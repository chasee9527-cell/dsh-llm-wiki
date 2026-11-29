/**
 * Local Markdown vault engine: scans `vaultRoot`, parses YAML frontmatter,
 * enforces strict path containment, resolves `[[WikiLinks]]` & backlinks,
 * supports dual-mode layouts (`llm-wiki` preset + `generic` arbitrary folder),
 * and refreshes an in-memory index via debounced `fs.watch`.
 *
 * Pure Node ESM — zero host-internal or TypeScript runtime dependencies.
 */
import { readdir, readFile, realpath, stat } from 'node:fs/promises'
import { watch } from 'node:fs'
import { basename, dirname, extname, join, normalize, relative, resolve, sep } from 'node:path'

import { parse as parseYaml } from 'yaml'

import { detectVaultLayout, EXCLUDED_DIRS } from './config.mjs'

const EXCLUDED = new Set(EXCLUDED_DIRS)
const WATCH_DEBOUNCE_MS = 400
const EXCERPT_CHARS = 220

export function httpError(status, message) {
  const error = new Error(message)
  error.status = status
  return error
}

function toPosix(value) {
  return value.split(sep).join('/')
}

function describeCause(error) {
  if (error && typeof error === 'object' && 'code' in error) return `${error.code}: ${error.message}`
  return error instanceof Error ? error.message : String(error)
}

/* ------------------------------------------------------------------ Path safety */

/**
 * Normalize a relative vault path and reject traversal attempts
 * (`../../etc/passwd`, `/etc/passwd`, `C:\Windows`, null bytes).
 */
export function normalizeRelPath(relPath) {
  const raw = String(relPath ?? '').trim()
  if (!raw) throw httpError(400, 'path 不能为空')
  if (raw.includes('\0')) throw httpError(400, 'path 包含非法字符')
  if (raw.startsWith('/') || /^[A-Za-z]:[\\/]/.test(raw)) {
    throw httpError(400, `path 必须是知识库内的相对路径：${raw}`)
  }
  const normalized = toPosix(normalize(raw))
  if (normalized === '.' || normalized === '..' || normalized.startsWith('../') || normalized.includes('/../')) {
    throw httpError(403, `path 不能跳出知识库：${raw}`)
  }
  return normalized
}

/** Resolve a relative path to an absolute `.md` file strictly inside `vaultRoot`. */
export function resolveVaultFile(vaultRoot, relPath) {
  if (!vaultRoot) throw httpError(503, '未配置 vaultRoot')
  const root = resolve(vaultRoot)
  const rel = normalizeRelPath(relPath)
  if (extname(rel).toLowerCase() !== '.md') throw httpError(400, `只支持 .md 文档：${rel}`)
  const abs = resolve(root, rel)
  if (abs !== root && !abs.startsWith(root + sep)) throw httpError(403, `path 不能跳出知识库：${rel}`)
  return { abs, relPath: toPosix(relative(root, abs)), vaultRoot: root }
}

/** Verify the resolved realpath (following symlinks) still stays inside `vaultRoot`. */
export async function assertRealPathInsideVault(vaultRoot, absPath, { allowMissing = false } = {}) {
  const realRoot = await realpath(resolve(vaultRoot))
  let target = resolve(absPath)
  const root = resolve(vaultRoot)
  if (target !== root && !target.startsWith(root + sep)) throw httpError(403, '路径超出知识库')
  for (;;) {
    try {
      const actual = await realpath(target)
      if (actual !== realRoot && !actual.startsWith(realRoot + sep)) throw httpError(403, '符号链接指向知识库外部')
      return
    } catch (error) {
      if (!allowMissing || error.code !== 'ENOENT' || target === root) throw error
      target = dirname(target)
    }
  }
}

/* ------------------------------------------------------------- YAML parsing */

/** Parse YAML frontmatter into plain values. */
export function parseFrontmatterLines(lines) {
  try {
    const result = parseYaml(lines.join('\n'))
    return result && typeof result === 'object' && !Array.isArray(result) ? result : {}
  } catch { return {} }
}

export function parseDocument(text) {
  const source = typeof text === 'string' ? text : ''
  const lines = source.split('\n')
  if (lines[0]?.trim() === '---') {
    const close = lines.findIndex((line, index) => index > 0 && (line.trim() === '---' || line.trim() === '...'))
    if (close > 0) {
      const frontmatterLines = lines.slice(1, close)
      return {
        frontmatterLines,
        data: parseFrontmatterLines(frontmatterLines),
        content: lines.slice(close + 1).join('\n'),
        bodyLine: close + 1,
      }
    }
  }
  return { frontmatterLines: null, data: {}, content: source, bodyLine: 0 }
}

/* --------------------------------------------------------------- Doc metadata */

const LINK_PATTERN = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/g

function parseLinks(content) {
  const links = []
  for (const match of content.matchAll(LINK_PATTERN)) {
    const target = match[1].trim()
    if (!target) continue
    links.push({ target, label: (match[2] ?? target).trim() })
  }
  return links
}

function firstHeading(content) {
  const match = content.match(/^#\s+(.+)$/m)
  return match ? match[1].trim() : null
}

function excerptOf(content) {
  return content
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[>*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, EXCERPT_CHARS)
}

function cleanMdInline(line) {
  return String(line ?? '')
    .replace(/\[\[([^\]|]+)\|([^\]]*)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractHooks(content) {
  const lines = String(content ?? '').split('\n')
  let quote = null
  const bullets = []

  for (const raw of lines) {
    const trimmed = raw.trim()
    if (!trimmed) continue

    if (!quote && trimmed.startsWith('>')) {
      const cleaned = cleanMdInline(trimmed.replace(/^>+\s*/, ''))
      const isMeta = /^(AI\s*维护|最后更新|本文件是|说明[:：]|注意[:：]|来源[:：]|盘点范围|Source:|Note:|Updated:|\[!)/i.test(cleaned)
      if (!isMeta && cleaned.length >= 16 && cleaned.length <= 160) {
        quote = cleaned
      }
      continue
    }

    if (bullets.length < 4 && /^(?:[-*+]\s+|\d+\.\s+)/.test(trimmed)) {
      const cleaned = cleanMdInline(trimmed.replace(/^(?:[-*+]\s+|\d+\.\s+)/, ''))
      const isNoise = /^(路径|来源|原文|原文链接|仓库地址|协议标准|更新时间|发布时间|作者|平台|沉淀去向|关联方法论|归档说明|http)/i.test(cleaned)
      if (!isNoise && cleaned.length >= 14 && cleaned.length <= 150) {
        bullets.push(cleaned)
      }
    }
  }

  const charCount = String(content ?? '').replace(/\s+/g, '').length
  const readingMinutes = Math.max(1, Math.min(30, Math.round(charCount / 450)))
  return { quote, bullets, readingMinutes }
}

function toList(value) {
  if (Array.isArray(value)) return value.map((entry) => String(entry).trim()).filter(Boolean)
  if (typeof value === 'string' && value.trim()) return [value.trim()]
  return []
}

export const DIGEST_STATUSES = ['ingested', 'linked', 'practiced']

function normalizeDigestStatus(value) {
  const status = typeof value === 'string' ? value.trim() : ''
  return DIGEST_STATUSES.includes(status) ? status : null
}

function cleanString(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed ? trimmed : null
}

function describeDoc(relPath, text, info) {
  const parsed = parseDocument(text)
  const frontmatter = parsed.data
  const links = parseLinks(parsed.content)
  const publishDate = cleanString(frontmatter.publish_date)
  const ingestedDate = cleanString(frontmatter.ingested_date)
  const mtimeMs = info?.mtimeMs ?? 0
  const tags = toList(frontmatter.tags)
    .map((entry) => entry.replace(/^#/, '').trim())
    .filter(Boolean)
  const hooks = extractHooks(parsed.content)
  const parts = relPath.split('/')
  const section = parts.length > 1 ? parts[0] : '_root'

  return {
    relPath,
    name: basename(relPath),
    section,
    title: cleanString(frontmatter.title) ?? firstHeading(parsed.content) ?? basename(relPath).replace(/\.md$/i, ''),
    type: cleanString(frontmatter.type),
    platform: cleanString(frontmatter.platform),
    author: cleanString(frontmatter.author),
    publishDate,
    ingestedDate,
    date: publishDate ?? ingestedDate ?? (mtimeMs ? new Date(mtimeMs).toISOString().slice(0, 10) : null),
    sourceUrl: cleanString(frontmatter.source_url),
    wikiTargets: toList(frontmatter.wiki_targets),
    tags,
    digestStatus: normalizeDigestStatus(frontmatter.digest_status),
    hasFrontmatter: Boolean(parsed.frontmatterLines),
    excerpt: excerptOf(parsed.content),
    quote: hooks.quote,
    bullets: hooks.bullets,
    readingMinutes: hooks.readingMinutes,
    links,
    mtimeMs,
    size: info?.size ?? text.length,
  }
}

/** External collected item: carries platform, sourceUrl, or explicit digestStatus. */
export function isCollected(doc) {
  return Boolean(doc.platform || doc.sourceUrl || doc.digestStatus)
}

function toListItem(doc) {
  return {
    relPath: doc.relPath,
    name: doc.name,
    title: doc.title,
    section: doc.section,
    type: doc.type,
    platform: doc.platform,
    author: doc.author,
    date: doc.date,
    publishDate: doc.publishDate,
    ingestedDate: doc.ingestedDate,
    sourceUrl: doc.sourceUrl,
    wikiTargets: doc.wikiTargets,
    tags: doc.tags ?? [],
    digestStatus: doc.digestStatus ?? doc.sheetStatus ?? null,
    collected: isCollected(doc),
    excerpt: doc.excerpt,
    readingMinutes: doc.readingMinutes ?? 1,
    mtimeMs: doc.mtimeMs,
  }
}

export const BOARD_STATUS_BY_ICON = {
  '📥 已收录': 'ingested',
  '📥 Ingested': 'ingested',
  '🔗 已关联': 'linked',
  '🔗 Linked': 'linked',
  '✅ 已实战或输出': 'practiced',
  '✅ 已实战': 'practiced',
  '✅ Practiced': 'practiced',
}

const BOARD_ICONS = Object.keys(BOARD_STATUS_BY_ICON)

function splitRow(line) {
  const body = line
    .trim()
    .replace(/^\|/, '')
    .replace(/(?<!\\)\|\s*$/, '')
  return body.split(/(?<!\\)\|/).map((cell) => cell.trim())
}

function parseBoard(text, relPath) {
  const parsed = parseDocument(text)
  const rows = new Map()
  let inTable = false
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (trimmed.startsWith('## ')) {
      inTable = /收录与消化流水|Digest Log|Ingestion Log/i.test(trimmed)
      continue
    }
    if (!inTable || !trimmed.startsWith('|')) continue
    if (/^\|[-:\s|]+\|$/.test(trimmed)) continue
    const cells = splitRow(trimmed)
    if (cells.length < 7) continue
    const link = cells[3].match(/\[\[([^\]\\|]+)/)
    if (!link) continue
    const target = link[1].trim()
    const statusIcon = BOARD_ICONS.find((icon) => cells[cells.length - 1].includes(icon))
    rows.set(target.toLowerCase().endsWith('.md') ? target : `${target}.md`, {
      platform: cells[1] || null,
      author: cells[2] || null,
      date: cells[0] || null,
      status: statusIcon ? BOARD_STATUS_BY_ICON[statusIcon] : null,
    })
  }
  return { relPath, exists: true, updatedAt: parsed.data.last_updated ?? null, rows }
}

async function readBoard(root, boardRelPath) {
  if (!boardRelPath) return { relPath: null, exists: false, updatedAt: null, rows: new Map() }
  const relPath = toPosix(boardRelPath)
  try {
    const abs = resolveVaultFile(root, boardRelPath).abs
    await assertRealPathInsideVault(root, abs)
    const text = await readFile(abs, 'utf8')
    return parseBoard(text, relPath)
  } catch {
    return { relPath, exists: false, updatedAt: null, rows: new Map() }
  }
}

export function withBoard(doc, board) {
  const row = board?.rows?.get(doc.relPath)
  if (!row) return doc
  return {
    ...doc,
    platform: doc.platform ?? row.platform,
    author: doc.author ?? row.author,
    date: doc.date ?? row.date,
    sheetStatus: row.status ?? null,
    platformFromBoard: !doc.platform && Boolean(row.platform),
    authorFromBoard: !doc.author && Boolean(row.author),
  }
}

export function effectiveStatus(doc) {
  if (DIGEST_STATUSES.includes(doc.digestStatus)) return doc.digestStatus
  if (DIGEST_STATUSES.includes(doc.sheetStatus)) return doc.sheetStatus
  return 'ingested'
}

/* ------------------------------------------------------------------ Index */

let cache = {
  loaded: false,
  dirty: true,
  vaultRoot: null,
  configKey: '',
  layout: null,
  docs: [],
  byRelPath: new Map(),
  dirs: [],
  board: { relPath: null, exists: false, updatedAt: null, rows: new Map() },
  updatedAt: null,
}

let watcher = null
let watcherRoot = null
let debounceTimer = null

function markDirty() {
  cache.dirty = true
}

function stopWatcher() {
  if (watcher) {
    try {
      watcher.close()
    } catch {
      // ignore close errors
    }
  }
  watcher = null
  watcherRoot = null
  if (debounceTimer) {
    clearTimeout(debounceTimer)
    debounceTimer = null
  }
}

function ensureWatcher(vaultRoot) {
  if (watcher && watcherRoot === vaultRoot) return
  stopWatcher()
  try {
    watcher = watch(vaultRoot, { recursive: true }, () => {
      if (debounceTimer) clearTimeout(debounceTimer)
      debounceTimer = setTimeout(markDirty, WATCH_DEBOUNCE_MS)
      if (typeof debounceTimer.unref === 'function') debounceTimer.unref()
    })
    watcher.on('error', () => {
      stopWatcher()
      markDirty()
    })
    if (typeof watcher.unref === 'function') watcher.unref()
    watcherRoot = vaultRoot
  } catch {
    watcher = null
    watcherRoot = null
    markDirty()
  }
}

async function scan(root) {
  const files = []
  const dirs = new Set()
  async function walk(dir) {
    const entries = await readdir(join(root, dir), { withFileTypes: true })
    for (const entry of entries) {
      if (entry.name.startsWith('.') || EXCLUDED.has(entry.name)) continue
      const rel = dir ? `${dir}/${entry.name}` : entry.name
      if (entry.isDirectory()) {
        dirs.add(rel)
        await walk(rel)
      } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
        files.push(rel)
      }
    }
  }
  await walk('')
  return { files: files.sort(), dirs: [...dirs].sort() }
}

function compareSectionsWithOrder(order) {
  return (a, b) => {
    const ia = order.indexOf(a)
    const ib = order.indexOf(b)
    const ra = ia === -1 ? order.length : ia
    const rb = ib === -1 ? order.length : ib
    return ra !== rb ? ra - rb : a.localeCompare(b, 'zh')
  }
}

export async function getIndex({ vaultRoot, preset = 'auto', paths = {}, force = false } = {}) {
  if (!vaultRoot) throw httpError(503, '未配置 vaultRoot，无法读取知识库')
  const root = resolve(vaultRoot)
  const configKey = JSON.stringify({ preset, paths })
  ensureWatcher(root)

  if (!force && !cache.dirty && cache.loaded && cache.vaultRoot === root && cache.configKey === configKey) {
    return cache
  }

  let scanned
  try {
    scanned = await scan(root)
  } catch (error) {
    throw httpError(503, `扫描知识库失败：${root}（${describeCause(error)}）`)
  }

  const topDirs = scanned.dirs.filter((dir) => !dir.includes('/'))
  const layout = detectVaultLayout(topDirs, { preset, paths })

  const docs = []
  for (const rel of scanned.files) {
    const abs = join(root, rel)
    try {
      await assertRealPathInsideVault(root, abs)
      const [text, info] = await Promise.all([readFile(abs, 'utf8'), stat(abs)])
      docs.push(describeDoc(rel, text, info))
    } catch {
      // skip single unreadable file
    }
  }

  const byRelPath = new Map(docs.map((doc) => [doc.relPath, doc]))
  cache = {
    loaded: true,
    dirty: false,
    vaultRoot: root,
    configKey,
    layout,
    docs,
    byRelPath,
    dirs: scanned.dirs,
    board: await readBoard(root, layout.digestBoard),
    updatedAt: new Date().toISOString(),
  }
  return cache
}

export function invalidate() {
  markDirty()
}

/* ---------------------------------------------------------------- WikiLinks */

function cleanLinkTarget(target) {
  return String(target ?? '').replace(/^\[\[/, '').replace(/\]\]$/, '')
    .split('|')[0]
    .split('#')[0]
    .trim()
}

export function resolveLinkDetails(index, target, sourcePath = '') {
  const clean = cleanLinkTarget(target)
  if (!clean) return { relPath: null, ambiguous: false, candidates: [] }
  const ext = clean.toLowerCase().endsWith('.md') ? clean : `${clean}.md`
  if (clean.startsWith('./') || clean.startsWith('../')) {
    const candidate = normalize(join(dirname(sourcePath), ext)).split(sep).join('/')
    return { relPath: index.byRelPath.has(candidate) ? candidate : null, ambiguous: false, candidates: index.byRelPath.has(candidate) ? [candidate] : [] }
  }
  if (ext.includes('/') && index.byRelPath.has(ext)) return { relPath: ext, ambiguous: false, candidates: [ext] }
  const candidates = index.docs.filter(doc => doc.name === basename(ext)).map(doc => doc.relPath)
  const same = candidates.filter(path => dirname(path) === dirname(sourcePath))
  if (same.length === 1) return { relPath: same[0], ambiguous: false, candidates }
  return { relPath: candidates.length === 1 ? candidates[0] : null, ambiguous: candidates.length > 1, candidates }
}
export function resolveLink(index, target, sourcePath = '') { return resolveLinkDetails(index, target, sourcePath).relPath }

/* ------------------------------------------------------------------ Public API */

export async function getTree({ vaultRoot, preset, paths } = {}) {
  const index = await getIndex({ vaultRoot, preset, paths })
  const counts = new Map()
  let rootDocCount = 0

  for (const doc of index.docs) {
    const parts = doc.relPath.split('/')
    if (parts.length < 2) {
      rootDocCount += 1
      continue
    }
    counts.set(parts[0], (counts.get(parts[0]) ?? 0) + 1)
    if (parts.length > 2) {
      const key = `${parts[0]}/${parts[1]}`
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
  }

  const topDirs = index.dirs.filter((dir) => !dir.includes('/'))
  const sorter = compareSectionsWithOrder(index.layout.sectionOrder ?? [])
  const archiveDir = index.layout.archiveDir

  const sections = topDirs.sort(sorter).map((dir) => ({
    id: dir,
    dir,
    label: dir,
    count: counts.get(dir) ?? 0,
    isArchive: Boolean(archiveDir && dir === archiveDir),
    children: index.dirs
      .filter((child) => child.startsWith(`${dir}/`) && !child.slice(dir.length + 1).includes('/'))
      .sort(sorter)
      .map((child) => ({
        id: child,
        dir: child,
        label: child.split('/').pop(),
        count: counts.get(child) ?? 0,
      })),
  }))

  // In generic/flat vaults where notes live directly in root, surface a clean Root section.
  if (rootDocCount > 0 && (sections.length === 0 || index.layout.mode === 'generic')) {
    sections.unshift({
      id: '_root',
      dir: '_root',
      label: 'Root',
      count: rootDocCount,
      isArchive: false,
      children: [],
    })
  }

  return {
    vaultRoot: index.vaultRoot,
    mode: index.layout.mode,
    layout: index.layout,
    updatedAt: index.updatedAt,
    docCount: index.docs.length,
    sections,
  }
}

function includesText(haystack, needle) {
  return String(haystack ?? '').toLowerCase().includes(needle)
}

export async function listDocs({ vaultRoot, preset, paths, section, platform, author, status, q } = {}) {
  const index = await getIndex({ vaultRoot, preset, paths })
  let docs = index.docs.map((doc) => withBoard(doc, index.board))

  if (section && section !== 'all') {
    if (section === '_root') {
      docs = docs.filter((doc) => !doc.relPath.includes('/'))
    } else {
      const target = String(section).replace(/\/+$/, '')
      docs = docs.filter((doc) => doc.relPath === target || doc.relPath.startsWith(`${target}/`))
    }
  }
  if (platform && platform !== 'all') {
    docs = docs.filter((doc) => doc.platform === platform)
  }
  if (author && author !== 'all') {
    docs = docs.filter((doc) => doc.author === author)
  }
  if (status && status !== 'all') {
    docs =
      status === 'none'
        ? docs.filter((doc) => (doc.digestStatus ?? doc.sheetStatus ?? null) === null)
        : docs.filter((doc) => isCollected(doc) && effectiveStatus(doc) === status)
  }
  const needle = String(q ?? '').trim().toLowerCase()
  if (needle) {
    docs = docs.filter(
      (doc) =>
        includesText(doc.title, needle) ||
        includesText(doc.excerpt, needle) ||
        includesText(doc.relPath, needle) ||
        includesText(doc.author, needle) ||
        includesText(doc.platform, needle) ||
        (doc.tags ?? []).some((tag) => includesText(tag, needle)) ||
        doc.wikiTargets.some((target) => includesText(target, needle)),
    )
  }

  const sorted = [...docs].sort((a, b) => {
    if (a.date && b.date && a.date !== b.date) return a.date < b.date ? 1 : -1
    if (a.date && !b.date) return -1
    if (!a.date && b.date) return 1
    return a.relPath.localeCompare(b.relPath, 'zh')
  })

  return {
    total: docs.length,
    items: sorted.map(toListItem),
    truncated: false,
  }
}

export async function readDoc({ vaultRoot, preset, paths, relPath } = {}) {
  const { abs, relPath: rel } = resolveVaultFile(vaultRoot, relPath)
  let text
  try {
    await assertRealPathInsideVault(vaultRoot, abs)
    text = await readFile(abs, 'utf8')
  } catch (error) {
    if (error?.status) throw error
    if (error && typeof error === 'object' && error.code === 'ENOENT') throw httpError(404, `文档不存在：${rel}`)
    throw httpError(500, `读取文档失败：${rel}（${describeCause(error)}）`)
  }

  const [info, index] = await Promise.all([stat(abs), getIndex({ vaultRoot, preset, paths })])
  const doc = withBoard(describeDoc(rel, text, info), index.board)
  const parsed = parseDocument(text)
  const resolvedLinks = doc.links.map((link) => ({ ...link, ...resolveLinkDetails(index, link.target, rel) }))
  const wikiTargets = doc.wikiTargets.map((target) => ({ target, ...resolveLinkDetails(index, target, rel) }))
  const backlinks = index.docs
    .filter((other) => other.relPath !== rel)
    .filter(
      (other) =>
        other.links.some((link) => resolveLink(index, link.target, other.relPath) === rel) ||
        other.wikiTargets.some((target) => resolveLink(index, target, other.relPath) === rel),
    )
    .map((other) => ({ relPath: other.relPath, title: other.title, section: other.section }))

  return {
    relPath: rel,
    title: doc.title,
    meta: toListItem(doc),
    frontmatter: parsed.data,
    content: parsed.content,
    hasFrontmatter: doc.hasFrontmatter,
    resolvedLinks,
    wikiTargets,
    backlinks,
  }
}

export async function refreshVault({ vaultRoot, preset, paths } = {}) {
  const index = await getIndex({ vaultRoot, preset, paths, force: true })
  return { ok: true, mode: index.layout.mode, docCount: index.docs.length, updatedAt: index.updatedAt }
}

export async function searchVault({ vaultRoot, preset, paths, q, limit = 20 } = {}) {
  const needle = String(q ?? '').trim()
  if (!needle) throw httpError(400, 'q 不能为空')
  const { items, total } = await listDocs({ vaultRoot, preset, paths, q: needle })
  return { total, items: items.slice(0, Math.min(Math.max(limit, 1), 50)) }
}
