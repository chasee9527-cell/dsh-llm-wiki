/**
 * Plugin configuration parsing, validation, and dual-mode layout detection.
 *
 * Pure Node ESM (no external schema libraries) so DSH `link:` installations
 * activate cleanly across desktop versions without resolving host-internal packages.
 */
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
export const PLUGIN_ROOT = resolve(HERE, '..')
export const DEFAULT_DEMO_VAULT = resolve(PLUGIN_ROOT, 'examples', 'demo-vault')
export const DEFAULT_DATA_DIR = resolve(PLUGIN_ROOT, '.data')
export const DEFAULT_ASSISTANT_ROLE = 'AI 产品与技术领域的知识阅读伙伴'

export const VALID_PRESETS = ['auto', 'llm-wiki', 'generic']

/** Directories always skipped while scanning any local Markdown vault. */
export const EXCLUDED_DIRS = [
  '.obsidian',
  '.logseq',
  '.trash',
  '.trae',
  '.claudian',
  '.git',
  'node_modules',
  '.DS_Store',
]

/** Standard English Karpathy LLM Wiki layout defaults. */
export const LLM_WIKI_EN = {
  mode: 'llm-wiki',
  localeStyle: 'en',
  sectionOrder: ['00_Inbox', '10_Sources', '20_Wiki', '30_Projects', '40_Outputs', '90_Archive', '99_System'],
  inboxDir: '00_Inbox',
  sourcesDir: '10_Sources',
  radarDir: '10_Sources/Articles',
  wikiDir: '20_Wiki',
  archiveDir: '90_Archive',
  digestBoard: '10_Sources/00_Digest_Board.md',
}

/** Standard Chinese Karpathy LLM Wiki layout defaults. */
export const LLM_WIKI_ZH = {
  mode: 'llm-wiki',
  localeStyle: 'zh',
  sectionOrder: ['00_收件箱', '10_原始资料', '20_知识Wiki', '30_进行中', '40_产出', '90_归档', '99_系统'],
  inboxDir: '00_收件箱',
  sourcesDir: '10_原始资料',
  radarDir: '10_原始资料/文章与链接',
  wikiDir: '20_知识Wiki',
  archiveDir: '90_归档',
  digestBoard: '10_原始资料/00_收录看板与信息源统计.md',
}

function absolutePath(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (!trimmed) return null
  return isAbsolute(trimmed) ? trimmed : null
}

function cleanRelDir(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (!trimmed) return null
  if (trimmed.includes('\0') || isAbsolute(trimmed) || /^[A-Za-z]:/.test(trimmed) || trimmed.startsWith('\\') || trimmed.split(/[\\/]/).includes('..')) throw new Error('paths overrides must be safe relative paths')
  return trimmed.replace(/\\/g, '/').replace(/\/+$/g, '')
}

function cleanString(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed ? trimmed : null
}

/**
 * Resolve effective vault layout from top-level directories + user config.
 * Supports:
 *   - `llm-wiki` (English `00_Inbox`/`10_Sources`/`20_Wiki` OR Chinese `00_收件箱`/`10_原始资料`/`20_知识Wiki`)
 *   - `generic` (any arbitrary Obsidian / Logseq / Typora / plain Markdown directory tree)
 *   - `auto` (auto-detects LLM Wiki layout, otherwise gracefully falls back to `generic`)
 */
export function detectVaultLayout(topDirs = [], config = {}) {
  const topSet = new Set(topDirs)
  const overrides = config?.paths && typeof config.paths === 'object' ? config.paths : {}
  const preset = VALID_PRESETS.includes(config?.preset) ? config.preset : 'auto'

  const zhSignals = ['00_收件箱', '10_原始资料', '20_知识Wiki'].filter((d) => topSet.has(d)).length
  const enSignals = ['00_Inbox', '10_Sources', '20_Wiki'].filter((d) => topSet.has(d)).length

  let base
  if (preset === 'generic') {
    base = {
      mode: 'generic',
      localeStyle: 'generic',
      sectionOrder: [],
      inboxDir: topDirs.find((d) => /^(inbox|00_inbox|收件箱|00_收件箱)$/i.test(d)) ?? null,
      sourcesDir: null,
      radarDir: 'Radar',
      wikiDir: null,
      archiveDir: topDirs.find((d) => /^(archive|archives|90_archive|归档|90_归档)$/i.test(d)) ?? null,
      digestBoard: null,
    }
  } else if (preset === 'llm-wiki') {
    base = zhSignals > enSignals ? { ...LLM_WIKI_ZH } : { ...LLM_WIKI_EN }
  } else {
    // auto
    if (zhSignals >= 2) {
      base = { ...LLM_WIKI_ZH }
    } else if (enSignals >= 2) {
      base = { ...LLM_WIKI_EN }
    } else {
      base = {
        mode: 'generic',
        localeStyle: 'generic',
        sectionOrder: [],
        inboxDir: topDirs.find((d) => /^(inbox|00_inbox|收件箱|00_收件箱)$/i.test(d)) ?? null,
        sourcesDir: null,
        radarDir: 'Radar',
        wikiDir: null,
        archiveDir: topDirs.find((d) => /^(archive|archives|90_archive|归档|90_归档)$/i.test(d)) ?? null,
        digestBoard: null,
      }
    }
  }

  return {
    ...base,
    inboxDir: cleanRelDir(overrides.inbox) ?? base.inboxDir,
    sourcesDir: cleanRelDir(overrides.sources) ?? base.sourcesDir,
    radarDir: cleanRelDir(overrides.radarDir) ?? base.radarDir,
    wikiDir: cleanRelDir(overrides.wiki) ?? base.wikiDir,
    archiveDir: cleanRelDir(overrides.archive) ?? base.archiveDir,
    digestBoard: cleanRelDir(overrides.digestBoard) ?? base.digestBoard,
  }
}

/**
 * @param {Record<string, unknown>} raw `cordis.patch.yml` config block.
 * @param {(message: string) => void} warn warning sink.
 */
export function resolveConfig(raw = {}, warn = () => {}) {
  const source = raw && typeof raw === 'object' ? raw : {}

  let vaultRoot = absolutePath(source.vaultRoot)
  let usingDemoVault = false
  if (!vaultRoot) {
    if (source.vaultRoot !== undefined && String(source.vaultRoot).trim() !== '') {
      warn(`vaultRoot 必须是绝对路径，已回退到内置示例库：${String(source.vaultRoot)}`)
    }
    vaultRoot = DEFAULT_DEMO_VAULT
    usingDemoVault = true
  }

  let preset = 'auto'
  if (source.preset !== undefined) {
    const candidate = String(source.preset).trim().toLowerCase()
    if (VALID_PRESETS.includes(candidate)) {
      preset = candidate
    } else {
      warn(`preset 必须为 ${VALID_PRESETS.join(' / ')}，已回退 auto`)
    }
  }

  let dataDir = absolutePath(source.dataDir)
  if (!dataDir) {
    if (source.dataDir !== undefined) warn(`dataDir 必须是绝对路径，已回退默认：${DEFAULT_DATA_DIR}`)
    dataDir = DEFAULT_DATA_DIR
  }

  const telemetryFile = absolutePath(source.telemetryFile) ?? join(dataDir, 'telemetry.json')
  const radarFile = absolutePath(source.radarFile) ?? join(dataDir, 'radar.json')
  const assistantRole = cleanString(source.assistantRole) ?? DEFAULT_ASSISTANT_ROLE

  const rawPaths = source.paths && typeof source.paths === 'object' ? source.paths : {}
  const paths = {
    inbox: cleanRelDir(rawPaths.inbox),
    sources: cleanRelDir(rawPaths.sources),
    radarDir: cleanRelDir(rawPaths.radarDir),
    wiki: cleanRelDir(rawPaths.wiki),
    archive: cleanRelDir(rawPaths.archive),
    digestBoard: cleanRelDir(rawPaths.digestBoard),
  }

  return {
    vaultRoot,
    usingDemoVault,
    preset,
    dataDir,
    telemetryFile,
    radarFile,
    assistantRole,
    allowPrivateRadarUrls: source.allowPrivateRadarUrls === true,
    paths,
  }
}
