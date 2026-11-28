import test from 'node:test'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'

import { DEFAULT_DEMO_VAULT, detectVaultLayout, resolveConfig } from '../host/config.mjs'

test('resolveConfig falls back to built-in demo-vault when vaultRoot is omitted', () => {
  const warnings = []
  const cfg = resolveConfig({}, (msg) => warnings.push(msg))
  assert.equal(cfg.vaultRoot, DEFAULT_DEMO_VAULT)
  assert.equal(cfg.usingDemoVault, true)
  assert.equal(cfg.preset, 'auto')
  assert.equal(warnings.length, 0)
})

test('resolveConfig rejects relative vaultRoot and warns', () => {
  const warnings = []
  const cfg = resolveConfig({ vaultRoot: './relative/path' }, (msg) => warnings.push(msg))
  assert.equal(cfg.vaultRoot, DEFAULT_DEMO_VAULT)
  assert.equal(cfg.usingDemoVault, true)
  assert.equal(warnings.length, 1)
})

test('resolveConfig accepts absolute vaultRoot, preset, and custom assistantRole', () => {
  const customRoot = resolve('/tmp/sample-vault')
  const cfg = resolveConfig({
    vaultRoot: customRoot,
    preset: 'generic',
    assistantRole: '前端架构学习伙伴',
  })
  assert.equal(cfg.vaultRoot, customRoot)
  assert.equal(cfg.usingDemoVault, false)
  assert.equal(cfg.preset, 'generic')
  assert.equal(cfg.assistantRole, '前端架构学习伙伴')
})

test('detectVaultLayout auto-detects English LLM Wiki, Chinese LLM Wiki, and generic folders', () => {
  const enLayout = detectVaultLayout(['00_Inbox', '10_Sources', '20_Wiki', '90_Archive'])
  assert.equal(enLayout.mode, 'llm-wiki')
  assert.equal(enLayout.localeStyle, 'en')
  assert.equal(enLayout.digestBoard, '10_Sources/00_Digest_Board.md')

  const zhLayout = detectVaultLayout(['00_收件箱', '10_原始资料', '20_知识Wiki', '90_归档'])
  assert.equal(zhLayout.mode, 'llm-wiki')
  assert.equal(zhLayout.localeStyle, 'zh')
  assert.equal(zhLayout.digestBoard, '10_原始资料/00_收录看板与信息源统计.md')

  const genericLayout = detectVaultLayout(['Books', 'Daily', 'TechNotes', 'Archive'])
  assert.equal(genericLayout.mode, 'generic')
  assert.equal(genericLayout.archiveDir, 'Archive')
  assert.equal(genericLayout.digestBoard, null)
  assert.equal(genericLayout.radarDir, 'Radar')
})
