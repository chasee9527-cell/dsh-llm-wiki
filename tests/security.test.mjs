import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { DEFAULT_DEMO_VAULT } from '../host/config.mjs'
import { normalizeRelPath, readDoc, resolveVaultFile } from '../host/vault.mjs'

test('rejects path traversal, absolute paths, non-md files, and null bytes', () => {
  assert.throws(() => normalizeRelPath('../../etc/passwd'), (err) => err.status === 403)
  assert.throws(() => normalizeRelPath('20_Wiki/../../secret.md'), (err) => err.status === 403)
  assert.throws(() => normalizeRelPath('/etc/passwd'), (err) => err.status === 400)
  assert.throws(() => normalizeRelPath('C:\\Windows\\win.ini'), (err) => err.status === 400)
  assert.throws(() => normalizeRelPath('note\0.md'), (err) => err.status === 400)
  assert.throws(() => resolveVaultFile(DEFAULT_DEMO_VAULT, '10_Sources/config.json'), (err) => err.status === 400)
})

test('blocks symlinks escaping outside vaultRoot', async () => {
  const vaultDir = await mkdtemp(join(tmpdir(), 'dsh-llm-wiki-vault-'))
  const outsideDir = await mkdtemp(join(tmpdir(), 'dsh-llm-wiki-outside-'))
  try {
    const secretFile = join(outsideDir, 'secret.md')
    await writeFile(secretFile, '# Secret\nTop secret content\n', 'utf8')
    await symlink(secretFile, join(vaultDir, 'escape.md'))

    await assert.rejects(
      () => readDoc({ vaultRoot: vaultDir, relPath: 'escape.md' }),
      (err) => err.status === 403,
    )
  } finally {
    await rm(vaultDir, { recursive: true, force: true })
    await rm(outsideDir, { recursive: true, force: true })
  }
})
