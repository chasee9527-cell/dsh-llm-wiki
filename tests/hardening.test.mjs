import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile, cp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { isPublicAddress, safeFetchText } from '../host/safe-fetch.mjs'
import { detectVaultLayout, DEFAULT_DEMO_VAULT } from '../host/config.mjs'
import { assertRealPathInsideVault, parseDocument, getIndex, resolveLinkDetails, listDocs } from '../host/vault.mjs'
import { applyDigestStatus, updateDigestStatus } from '../host/digest.mjs'
import { decideRadarItem, saveRadarSources } from '../host/radar.mjs'
import { safeMarkdownUrl } from '../src/url-safety.mjs'

async function fixture(fn) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-hardening-'))
  try { await fn(dir) } finally { await rm(dir, { recursive: true, force: true }) }
}

test('blocks private, mapped and reserved addresses including DNS answers', async () => {
  for (const ip of ['127.0.0.1', '10.0.0.1', '100.64.0.1', '169.254.1.1', '172.31.0.1', '192.168.0.1', '224.0.0.1', '::1', '::ffff:8.8.8.8', 'fe80::1', 'ff02::1']) assert.equal(isPublicAddress(ip), false, ip)
  assert.equal(isPublicAddress('8.8.8.8'), true)
  await assert.rejects(safeFetchText('http://localhost/'), /Private/)
  await assert.rejects(safeFetchText('http://example.test/', { resolveHost: async () => [{ address: '10.2.3.4', family: 4 }] }), /Private/)
})

test('redirect schemes and oversized response rejected; private opt-in explicit', async () => {
  const server = createServer((req, res) => {
    if (req.url === '/redirect') { res.writeHead(302, { location: 'file:///etc/passwd' }); res.end(); return }
    res.writeHead(200, { 'content-type': 'text/plain' }); res.end('x'.repeat(2048))
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  try {
    const base = `http://127.0.0.1:${server.address().port}`
    await assert.rejects(safeFetchText(base), /Private/)
    await assert.rejects(safeFetchText(`${base}/redirect`, { allowPrivate: true }), /Invalid URL/)
    await assert.rejects(safeFetchText(base, { allowPrivate: true, maxBytes: 100 }), /byte limit/)
    assert.equal((await safeFetchText(base, { allowPrivate: true, maxBytes: 4096 })).length, 2048)
    const hostname = `http://example.test:${server.address().port}`
    assert.equal((await safeFetchText(hostname, { allowPrivate: true, maxBytes: 4096, resolveHost: async () => [{ address: '127.0.0.1', family: 4 }] })).length, 2048)
  } finally { await new Promise(resolve => server.close(resolve)) }
})

test('all path overrides reject traversal and symlink ancestors are contained', async () => fixture(async root => {
  for (const name of ['inbox', 'sources', 'radarDir', 'wiki', 'archive', 'digestBoard']) for (const value of ['../outside', '/tmp/outside', 'x/../outside', 'x\0y', 'C:\\temp']) assert.throws(() => detectVaultLayout([], { paths: { [name]: value } }))
  const outside = join(root, 'outside'); const vault = join(root, 'vault')
  await mkdir(outside); await mkdir(vault); await symlink(outside, join(vault, 'Radar'))
  await assert.rejects(assertRealPathInsideVault(vault, join(vault, 'Radar', 'new.md'), { allowMissing: true }), /符号链接/)
  const radarFile = join(root, 'radar.json')
  await writeFile(radarFile, JSON.stringify({ version: 3, sources: [], items: [{ id: 'a', title: '测试', platform: '微信公众号', status: 'pending', url: 'https://example.org' }] }))
  await assert.rejects(decideRadarItem({ vaultRoot: vault, radarFile, id: 'a', action: 'ingest' }), /符号链接/)
  assert.deepEqual(await import('node:fs/promises').then(fs => fs.readdir(outside)), [])
}))

test('YAML comments, strings, arrays, scalars and CRLF round trip', () => {
  const input = '---\r\ndigest_status: ingested # ingested | linked | practiced\r\nauthor: "A \\"B\\""\r\ntags: ["one, two", three]\r\nnotes: |\r\n  first\r\n  second\r\n---\r\nBody'
  const parsed = parseDocument(input)
  assert.equal(parsed.data.digest_status, 'ingested')
  assert.equal(parsed.data.author, 'A "B"')
  assert.deepEqual(parsed.data.tags, ['one, two', 'three'])
  assert.equal(parsed.data.notes, 'first\nsecond\n')
  const output = applyDigestStatus(input, 'linked')
  assert.equal(output, input.replace('digest_status: ingested', 'digest_status: linked'))
  assert.equal(applyDigestStatus('---\r\ndigest_status: |\r\n  old\r\nfoo: bar\r\n---\r\nbody', 'linked'), '---\r\ndigest_status: linked\r\nfoo: bar\r\n---\r\nbody')
  assert.match(applyDigestStatus('---\na:\n  digest_status: nested\n---\n', 'linked'), /  digest_status: nested\ndigest_status: linked/)
})

test('relative WikiLinks prefer local and report ambiguity', async () => fixture(async root => {
  await mkdir(join(root, 'a')); await mkdir(join(root, 'b')); await mkdir(join(root, 'c'))
  for (const path of ['a/Note.md', 'b/Note.md', 'a/Other.md']) await writeFile(join(root, path), '# x')
  const index = await getIndex({ vaultRoot: root, force: true })
  assert.equal(resolveLinkDetails(index, './Other', 'a/Note.md').relPath, 'a/Other.md')
  assert.equal(resolveLinkDetails(index, '../b/Note', 'a/Other.md').relPath, 'b/Note.md')
  assert.equal(resolveLinkDetails(index, 'Note', 'a/Other.md').relPath, 'a/Note.md')
  assert.equal(resolveLinkDetails(index, 'Note', 'c/Other.md').ambiguous, true)
}))

test('concurrent digest writes preserve independent board rows', async () => fixture(async root => {
  await cp(DEFAULT_DEMO_VAULT, root, { recursive: true })
  const first = '10_Sources/Articles/2026-11-27_Ebbinghaus_Memory_for_PKM.md'
  const second = '10_Sources/Articles/2026-11-24_Karpathy_LLM_Wiki_Pattern.md'
  await Promise.all([updateDigestStatus({ vaultRoot: root, relPath: first, status: 'practiced' }), updateDigestStatus({ vaultRoot: root, relPath: second, status: 'linked' })])
  const board = await readFile(join(root, '10_Sources/00_Digest_Board.md'), 'utf8')
  assert.match(board, /2026-11-27_Ebbinghaus_Memory_for_PKM.*✅ 已实战或输出/)
  assert.match(board, /2026-11-24_Karpathy_LLM_Wiki_Pattern.*🔗 已关联/)
}))

test('explicit empty subscriptions persist', async () => fixture(async root => {
  const radarFile = join(root, 'radar.json')
  const result = await saveRadarSources({ radarFile, sources: [] })
  assert.deepEqual(result.sources, [])
  assert.deepEqual(JSON.parse(await readFile(radarFile, 'utf8')).sources, [])
}))

test('markdown scheme allowlist rejects script and data URLs', () => {
  for (const value of ['javascript:alert(1)', 'data:text/html,x', 'file:///etc/passwd', '//example.com']) assert.equal(safeMarkdownUrl(value), false)
  assert.equal(safeMarkdownUrl('https://example.com'), true)
  assert.equal(safeMarkdownUrl('mailto:a@example.com'), true)
  assert.equal(safeMarkdownUrl('mailto:a@example.com', true), false)
})

test('compiled CSS scopes utility selectors', async () => {
  const bundle = await readFile(new URL('../client.js', import.meta.url), 'utf8')
  assert.match(bundle, /:where\(\.dsh-llm-wiki\) \.flex\s*\{/)
  for (const name of ['flex', 'grid', 'hidden']) assert.doesNotMatch(bundle, new RegExp(`^\\s*\\.${name}\\s*\\{`, 'm'))
})

test('more than 800 documents remain accessible with accurate metadata', async () => fixture(async root => {
  await Promise.all(Array.from({ length: 805 }, (_, i) => writeFile(join(root, `${String(i).padStart(4, '0')}.md`), `# ${i}`)))
  const result = await listDocs({ vaultRoot: root, preset: 'generic' })
  assert.equal(result.total, 805)
  assert.equal(result.items.length, 805)
  assert.equal(result.truncated, false)
}))

test('file lock serializes updates across independent processes', async () => fixture(async root => {
  const { spawn } = await import('node:child_process')
  const file = join(root, 'counter.json')
  await writeFile(file, '0')
  const storage = new URL('../host/storage.mjs', import.meta.url).href
  const source = `import { withFileLock, atomicWrite } from ${JSON.stringify(storage)}; import { readFile } from 'node:fs/promises'; const path = process.argv[1]; for (let i=0;i<8;i++) await withFileLock(path, async () => { const n = Number(await readFile(path,'utf8')); await new Promise(r => setTimeout(r, 2)); await atomicWrite(path, String(n+1)) })`
  const child = () => new Promise((resolve, reject) => {
    const proc = spawn(process.execPath, ['--input-type=module', '-e', source, file], { stdio: 'inherit' })
    proc.on('error', reject); proc.on('exit', code => code === 0 ? resolve() : reject(new Error(`child exit ${code}`)))
  })
  await Promise.all([child(), child(), child()])
  assert.equal(await readFile(file, 'utf8'), '24')
}))
