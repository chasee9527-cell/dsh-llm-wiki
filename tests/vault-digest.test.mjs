import test from 'node:test'
import assert from 'node:assert/strict'
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { DEFAULT_DEMO_VAULT } from '../host/config.mjs'
import { applyDigestStatus, getFeed, getStats, updateDigestStatus } from '../host/digest.mjs'
import { getTree, invalidate, listDocs, parseDocument, readDoc } from '../host/vault.mjs'

test('demo-vault boots in llm-wiki mode with accurate KPI, platform/author stats, and WikiLinks', async () => {
  invalidate()
  const tree = await getTree({ vaultRoot: DEFAULT_DEMO_VAULT })
  assert.equal(tree.mode, 'llm-wiki')
  assert.ok(tree.docCount >= 8)
  assert.ok(tree.sections.some((s) => s.dir === '90_Archive' && s.isArchive === true))

  const stats = await getStats({ vaultRoot: DEFAULT_DEMO_VAULT })
  assert.equal(stats.mode, 'llm-wiki')
  assert.equal(stats.kpi.inboxPending, 1)
  assert.equal(stats.kpi.collected, 3)
  assert.equal(stats.kpi.statusCounts.ingested, 1)
  assert.equal(stats.kpi.statusCounts.linked, 1)
  assert.equal(stats.kpi.statusCounts.practiced, 1)
  assert.equal(stats.kpi.activeNotes, stats.kpi.docCount - 1) // excludes 90_Archive

  const doc = await readDoc({
    vaultRoot: DEFAULT_DEMO_VAULT,
    relPath: '20_Wiki/Concepts/Agent_Harness_Architecture.md',
  })
  assert.ok(doc.resolvedLinks.some((l) => l.relPath === '20_Wiki/Methods/LLM_Evaluation_Rubrics.md'))
  assert.ok(doc.backlinks.some((b) => b.relPath === '10_Sources/Articles/2026-11-20_Anthropic_Building_Effective_Agents.md'))

  const feed = await getFeed({ vaultRoot: DEFAULT_DEMO_VAULT, channel: 'all' })
  assert.ok(feed.items.length > 0)
})

test('atomic digest_status write-back preserves body & other YAML fields and syncs digest board', async () => {
  const tempVault = await mkdtemp(join(tmpdir(), 'dsh-llm-wiki-copy-'))
  try {
    await cp(DEFAULT_DEMO_VAULT, tempVault, { recursive: true })
    const targetRel = '10_Sources/Articles/2026-11-27_Ebbinghaus_Memory_for_PKM.md'
    const beforeText = await readFile(join(tempVault, targetRel), 'utf8')
    const beforeParsed = parseDocument(beforeText)

    const res = await updateDigestStatus({
      vaultRoot: tempVault,
      relPath: targetRel,
      status: 'practiced',
    })
    assert.equal(res.ok, true)
    assert.equal(res.changed, true)
    assert.equal(res.updatedBoard, true)

    const afterText = await readFile(join(tempVault, targetRel), 'utf8')
    const afterParsed = parseDocument(afterText)
    assert.equal(afterParsed.data.digest_status, 'practiced')
    assert.equal(afterParsed.data.platform, beforeParsed.data.platform)
    assert.equal(afterParsed.data.author, beforeParsed.data.author)
    assert.equal(afterParsed.content, beforeParsed.content)

    const boardText = await readFile(join(tempVault, '10_Sources/00_Digest_Board.md'), 'utf8')
    assert.match(boardText, /2026-11-27_Ebbinghaus_Memory_for_PKM.*✅ 已实战或输出/)
  } finally {
    await rm(tempVault, { recursive: true, force: true })
  }
})

test('applyDigestStatus creates frontmatter cleanly when a plain Markdown note has none', () => {
  const plain = '# Plain Note\n\nJust body text.\n'
  const updated = applyDigestStatus(plain, 'linked')
  const parsed = parseDocument(updated)
  assert.equal(parsed.data.digest_status, 'linked')
  assert.equal(parsed.content.trim(), plain.trim())
})

test('generic mode reads arbitrary non-LLM-Wiki Markdown folders without errors', async () => {
  const tempVault = await mkdtemp(join(tmpdir(), 'dsh-llm-wiki-generic-'))
  try {
    await mkdir(join(tempVault, 'Books'), { recursive: true })
    await mkdir(join(tempVault, 'Engineering'), { recursive: true })
    await writeFile(join(tempVault, 'README.md'), '# My Notes\n\nRoot note linking [[Distributed_Systems]].\n', 'utf8')
    await writeFile(
      join(tempVault, 'Engineering', 'Distributed_Systems.md'),
      '---\ntags:\n  - Systems\n  - Consensus\n---\n\n# Distributed Systems\n\nNotes on Raft and Paxos.\n',
      'utf8',
    )
    await writeFile(join(tempVault, 'Books', 'Designing_Data_Intensive.md'), '# DDIA\n\nSee [[Distributed_Systems]].\n', 'utf8')

    invalidate()
    const tree = await getTree({ vaultRoot: tempVault })
    assert.equal(tree.mode, 'generic')
    assert.equal(tree.docCount, 3)
    assert.ok(tree.sections.some((s) => s.dir === '_root'))
    assert.ok(tree.sections.some((s) => s.dir === 'Engineering'))

    const stats = await getStats({ vaultRoot: tempVault })
    assert.equal(stats.mode, 'generic')
    assert.equal(stats.kpi.activeNotes, 3)
    assert.ok(stats.wordMatrix.words.length > 0)

    const list = await listDocs({ vaultRoot: tempVault, q: 'Raft' })
    assert.equal(list.total, 1)
    assert.equal(list.items[0].relPath, 'Engineering/Distributed_Systems.md')
  } finally {
    await rm(tempVault, { recursive: true, force: true })
  }
})
