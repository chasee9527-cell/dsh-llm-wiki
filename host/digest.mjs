/**
 * Knowledge analytics, Ebbinghaus recall feed, and atomic digestion write-back.
 *
 * Works seamlessly in both:
 *  - `llm-wiki` preset (layered Inbox / Sources / Wiki / Archive + optional digest board sync)
 *  - `generic` mode (arbitrary local Markdown folder without forced directory naming)
 *
 * All `.md` writes use same-directory temp file + atomic `rename` to prevent corruption.
 */
import { readFile } from 'node:fs/promises'
import { basename } from 'node:path'

import { atomicWrite, withFileLock } from './storage.mjs'
import { computeMemoryState, readTelemetry } from './telemetry.mjs'
import {
  assertRealPathInsideVault,
  DIGEST_STATUSES,
  effectiveStatus,
  getIndex,
  httpError,
  invalidate,
  isCollected,
  listDocs,
  parseDocument,
  resolveVaultFile,
  withBoard,
} from './vault.mjs'

export const DIGEST_LABELS = {
  ingested: '📥 已收录',
  linked: '🔗 已关联',
  practiced: '✅ 已实战或输出',
}

const BOARD_ICONS = [
  '📥 已收录',
  '📥 Ingested',
  '🔗 已关联',
  '🔗 Linked',
  '✅ 已实战或输出',
  '✅ 已实战',
  '✅ Practiced',
]
const AUTHOR_LIMIT = 20
const HANDLE_PATTERN = /^(.+?)\s*[(（]([A-Za-z0-9_.\-]+)[)）]$/

function normalizeAuthor(author) {
  const value = typeof author === 'string' ? author.trim() : ''
  if (!value) return { name: null, handle: null }
  const match = value.match(HANDLE_PATTERN)
  if (!match) return { name: value, handle: null }
  return { name: match[1].trim(), handle: match[2].trim() }
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

function describeCause(error) {
  if (error && typeof error === 'object' && 'code' in error) return `${error.code}: ${error.message}`
  return error instanceof Error ? error.message : String(error)
}

function unique(values) {
  return [...new Set(values.filter((value) => typeof value === 'string' && value.trim()).map((value) => value.trim()))]
}

function byDateDesc(a, b) {
  if (a.date && b.date && a.date !== b.date) return a.date < b.date ? 1 : -1
  if (a.date && !b.date) return -1
  if (!a.date && b.date) return 1
  return a.relPath.localeCompare(b.relPath, 'zh')
}

function percent(part, total) {
  if (!total) return 0
  return Math.round((part / total) * 1000) / 10
}

function makeIsActive(layout) {
  const archive = layout?.archiveDir
  return (doc) => {
    if (!archive) return true
    return doc.relPath !== archive && !doc.relPath.startsWith(`${archive}/`)
  }
}

function inDir(doc, dir) {
  if (!dir) return false
  return doc.relPath === dir || doc.relPath.startsWith(`${dir}/`)
}

function daysSinceDate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}/.test(dateStr)) return null
  const parsed = Date.parse(`${dateStr.slice(0, 10)}T00:00:00Z`)
  if (Number.isNaN(parsed)) return null
  return Math.max(0, Math.floor((Date.now() - parsed) / 86_400_000))
}

function buildBySection(docs, isActive) {
  const active = docs.filter(isActive)
  const sectionMap = new Map()

  for (const doc of active) {
    const parts = doc.relPath.split('/')
    const sec = parts.length > 1 ? parts[0] : '_root'
    const entry = sectionMap.get(sec) ?? {
      section: sec,
      label: sec === '_root' ? 'Root' : sec.replace(/^\d+_/, ''),
      count: 0,
      childrenMap: new Map(),
    }
    entry.count += 1
    if (parts.length > 2) {
      const childDir = `${parts[0]}/${parts[1]}`
      const child = entry.childrenMap.get(childDir) ?? { dir: childDir, label: parts[1], count: 0 }
      child.count += 1
      entry.childrenMap.set(childDir, child)
    }
    sectionMap.set(sec, entry)
  }

  return [...sectionMap.values()]
    .map((entry) => ({
      section: entry.section,
      label: entry.label,
      count: entry.count,
      share: percent(entry.count, active.length),
      children: [...entry.childrenMap.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'zh')),
    }))
    .sort((a, b) => b.count - a.count || a.section.localeCompare(b.section, 'zh'))
}

/** High-frequency tag & concept word matrix derived 100% from real vault notes. */
function buildWordMatrix(docs, isActive, layout) {
  const active = docs.filter(isActive)
  const map = new Map()

  const addTerm = (raw, weight, kind) => {
    const text = String(raw ?? '').replace(/^#/, '').trim()
    if (!text || text.length > 18) return
    const key = text.toLowerCase()
    const current = map.get(key)
    if (current) {
      current.score += weight
      current.count += 1
      if (kind === 'tag' && current.kind !== 'tag') {
        current.text = text
        current.kind = 'tag'
      }
    } else {
      map.set(key, { text, count: 1, score: weight, query: text, kind })
    }
  }

  for (const doc of active) {
    for (const tag of doc.tags ?? []) addTerm(tag, 3, 'tag')
  }

  for (const doc of active) {
    if (layout?.wikiDir && inDir(doc, layout.wikiDir) && !doc.name.startsWith('00_')) {
      if (doc.title.length <= 16) addTerm(doc.title, 1, 'concept')
    } else if (layout?.mode === 'generic' && doc.title.length <= 16) {
      addTerm(doc.title, 0.5, 'concept')
    }
  }

  const ranked = [...map.values()]
    .sort((a, b) => b.score - a.score || b.count - a.count || a.text.length - b.text.length || a.text.localeCompare(b.text, 'zh'))
    .slice(0, 30)

  const center = ranked[0] ?? { text: 'LLM Wiki', count: active.length, score: 1, query: '', kind: 'tag' }
  return {
    center: { text: center.text, count: center.count || active.length, query: center.query },
    words: ranked.map((entry, idx) => ({
      text: entry.text,
      count: active.filter((doc) =>
        [doc.title, doc.excerpt, doc.relPath, doc.author, doc.platform, ...(doc.tags || []), ...(doc.wikiTargets || [])].some((value) =>
          String(value || '').toLowerCase().includes(entry.query.toLowerCase()),
        ),
      ).length,
      query: entry.query,
      kind: entry.kind,
      isCenter: idx === 0,
    })),
    totalTagDocs: active.filter((doc) => (doc.tags ?? []).length > 0).length,
  }
}

function buildActivityHeatmap(docs, isActive) {
  const counts = new Map()
  for (const doc of docs) {
    if (!isActive(doc)) continue
    const d = (doc.ingestedDate ?? doc.publishDate ?? doc.date ?? '').slice(0, 10)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue
    counts.set(d, (counts.get(d) ?? 0) + 1)
  }

  const end = new Date()
  end.setUTCHours(0, 0, 0, 0)
  const dayOfWeek = (end.getUTCDay() + 6) % 7
  const endSunday = new Date(end.getTime() + (6 - dayOfWeek) * 86_400_000)
  const startMonday = new Date(endSunday.getTime() - 83 * 86_400_000)

  const weeks = []
  let totalInWindow = 0
  let activeDays = 0
  let peakDate = null
  let peakCount = 0

  for (let w = 0; w < 12; w += 1) {
    const days = []
    for (let d = 0; d < 7; d += 1) {
      const cur = new Date(startMonday.getTime() + (w * 7 + d) * 86_400_000)
      const iso = cur.toISOString().slice(0, 10)
      const count = counts.get(iso) ?? 0
      totalInWindow += count
      if (count > 0) activeDays += 1
      if (count > peakCount) {
        peakCount = count
        peakDate = iso
      }
      const tier = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4
      days.push({ date: iso, count, tier, future: cur.getTime() > end.getTime() })
    }
    weeks.push(days)
  }

  return { weeks, totalInWindow, activeDays, peakDate, peakCount }
}

/* ------------------------------------------------------------------ Stats */

export async function getStats({ vaultRoot, preset, paths, telemetryFile } = {}) {
  const index = await getIndex({ vaultRoot, preset, paths })
  const { docs, board, layout } = index
  const isActive = makeIsActive(layout)

  const telemetryData = telemetryFile
    ? await readTelemetry(telemetryFile).catch(() => ({ summary: null, docs: {} }))
    : { summary: null, docs: {} }
  const memoryFor = (relPath) => telemetryData.docs?.[relPath] ?? computeMemoryState(null)

  const rawPool = layout.sourcesDir
    ? docs.filter((doc) => inDir(doc, layout.sourcesDir) && doc.type !== 'dashboard')
    : docs.filter((doc) => isActive(doc) && doc.type !== 'dashboard')

  const raw = rawPool.map((doc) => withBoard(doc, board))
  const collected = raw.filter(isCollected)
  const boardFilled = collected.filter((doc) => doc.platformFromBoard || doc.authorFromBoard).length

  const statusCounts = { ingested: 0, linked: 0, practiced: 0 }
  for (const doc of collected) statusCounts[effectiveStatus(doc)] += 1
  const digested = statusCounts.linked + statusCounts.practiced

  const platformMap = new Map()
  for (const doc of collected) {
    const key = doc.platform ?? '未标注'
    const entry = platformMap.get(key) ?? { platform: key, count: 0, digested: 0, lastDate: null }
    entry.count += 1
    if (effectiveStatus(doc) !== 'ingested') entry.digested += 1
    if (doc.date && (!entry.lastDate || doc.date > entry.lastDate)) entry.lastDate = doc.date
    platformMap.set(key, entry)
  }
  const byPlatform = [...platformMap.values()]
    .map((entry) => ({ ...entry, share: percent(entry.count, collected.length) }))
    .sort((a, b) => b.count - a.count || a.platform.localeCompare(b.platform, 'zh'))

  const authorMap = new Map()
  for (const doc of collected) {
    const { name, handle } = normalizeAuthor(doc.author)
    if (!name) continue
    const entry = authorMap.get(name) ?? { author: name, handles: [], count: 0, digested: 0, platforms: {}, lastDate: null }
    entry.count += 1
    if (effectiveStatus(doc) !== 'ingested') entry.digested += 1
    if (handle && !entry.handles.includes(handle)) entry.handles.push(handle)
    if (doc.platform) entry.platforms[doc.platform] = (entry.platforms[doc.platform] ?? 0) + 1
    if (doc.date && (!entry.lastDate || doc.date > entry.lastDate)) entry.lastDate = doc.date
    authorMap.set(name, entry)
  }
  const byAuthor = [...authorMap.values()]
    .map((entry) => {
      const top = Object.entries(entry.platforms).sort((a, b) => b[1] - a[1])[0]
      return {
        author: entry.author,
        handles: entry.handles,
        count: entry.count,
        digested: entry.digested,
        digestRate: percent(entry.digested, entry.count),
        platform: top ? top[0] : null,
        lastDate: entry.lastDate,
      }
    })
    .sort((a, b) => b.count - a.count || a.author.localeCompare(b.author, 'zh'))
    .slice(0, AUTHOR_LIMIT)

  const digestItems = [...collected].sort(byDateDesc).map((doc) => ({
    relPath: doc.relPath,
    title: doc.title,
    platform: doc.platform,
    author: normalizeAuthor(doc.author).name,
    date: doc.date,
    daysSince: daysSinceDate(doc.ingestedDate ?? doc.date),
    sourceUrl: doc.sourceUrl,
    wikiTargets: doc.wikiTargets,
    tags: doc.tags ?? [],
    excerpt: doc.excerpt ?? '',
    quote: doc.quote ?? null,
    bullets: doc.bullets ?? [],
    readingMinutes: doc.readingMinutes ?? 1,
    digestStatus: effectiveStatus(doc),
    platformFromBoard: Boolean(doc.platformFromBoard),
    memory: memoryFor(doc.relPath),
  }))

  const bySection = buildBySection(docs, isActive)
  const wordMatrix = buildWordMatrix(docs, isActive, layout)
  const activityHeatmap = buildActivityHeatmap(docs, isActive)

  const activeDocs = docs.filter(isActive)
  const memoryOverview = { unread: 0, anchored: 0, fresh: 0, fading: 0, dormant: 0 }
  const topReadDocs = []
  for (const doc of activeDocs) {
    const m = memoryFor(doc.relPath)
    memoryOverview[m.tier] = (memoryOverview[m.tier] ?? 0) + 1
    if (m.deepCount > 0 || m.skimCount > 0) {
      topReadDocs.push({
        relPath: doc.relPath,
        title: doc.title,
        section: doc.section === '_root' ? 'Root' : doc.section.replace(/^\d+_/, ''),
        memory: m,
      })
    }
  }
  topReadDocs.sort(
    (a, b) =>
      b.memory.deepCount - a.memory.deepCount ||
      b.memory.totalActiveSec - a.memory.totalActiveSec ||
      (b.memory.lastReadAt ?? '').localeCompare(a.memory.lastReadAt ?? ''),
  )

  const kpi = {
    mode: layout.mode,
    docCount: docs.length,
    activeNotes: activeDocs.length,
    inboxPending: layout.inboxDir ? docs.filter((doc) => inDir(doc, layout.inboxDir)).length : 0,
    rawCount: raw.length,
    collected: collected.length,
    backlog: statusCounts.ingested,
    digested,
    digestionRate: percent(digested, collected.length),
    statusCounts,
    board: {
      relPath: board.relPath,
      exists: board.exists,
      updatedAt: board.updatedAt,
      rows: board.rows.size,
      filled: boardFilled,
    },
  }

  return {
    generatedAt: new Date().toISOString(),
    vaultRoot: index.vaultRoot,
    mode: layout.mode,
    kpi,
    bySection,
    byPlatform,
    byAuthor,
    wordMatrix,
    activityHeatmap,
    digestItems,
    telemetry: {
      ...(telemetryData.summary ?? {
        trackedDocs: 0,
        deepDocsCount: 0,
        totalDeepSessions: 0,
        totalActiveSec: 0,
        weekActiveSec: 0,
        memoryCounts: { anchored: 0, fresh: 0, fading: 0, dormant: 0 },
      }),
      memoryOverview,
      topReadDocs: topReadDocs.slice(0, 8),
    },
    telemetryDocs: telemetryData.docs ?? {},
  }
}

/* ---------------------------------------------------------- Recall Feed */

function hashString(input) {
  let h = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function seededShuffle(list, seed) {
  const arr = [...list]
  let state = (seed >>> 0) || 1
  for (let i = arr.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const j = state % (i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Calm recall & discovery feed powered by Ebbinghaus memory curve + local vault notes.
 * channel: 'all' | 'fading' | 'unread' | 'insight'
 */
export async function getFeed({ vaultRoot, preset, paths, telemetryFile, channel = 'all', seed } = {}) {
  const index = await getIndex({ vaultRoot, preset, paths })
  const { board, layout } = index
  const isActive = makeIsActive(layout)

  const telemetryData = telemetryFile
    ? await readTelemetry(telemetryFile).catch(() => ({ summary: null, docs: {} }))
    : { summary: null, docs: {} }
  const memoryFor = (relPath) => telemetryData.docs?.[relPath] ?? computeMemoryState(null)

  const numericSeed = Number.isFinite(Number(seed)) && Number(seed) > 0
    ? Number(seed)
    : hashString(today())

  const unreadPool = layout.sourcesDir
    ? index.docs.filter((doc) => inDir(doc, layout.sourcesDir) && doc.type !== 'dashboard').map((doc) => withBoard(doc, board)).filter(isCollected)
    : index.docs.filter((doc) => isActive(doc) && doc.type !== 'dashboard' && doc.type !== 'wiki-index' && !doc.name.startsWith('00_'))

  const unreadCards = unreadPool
    .map((doc) => {
      const memory = memoryFor(doc.relPath)
      const days = daysSinceDate(doc.ingestedDate ?? doc.date)
      const hasBridge = (doc.wikiTargets ?? []).length > 0
      const hookLabel = memory.tier === 'fading' || memory.tier === 'dormant'
        ? `渐渐淡去 · ${memory.daysSinceRead ?? 0} 天前读过`
        : hasBridge
          ? `待初遇 · 可联动 ${doc.wikiTargets.length} 篇笔记`
          : `待初遇 · 约 ${doc.readingMinutes ?? 3} 分钟精读`
      return {
        id: `doc:${doc.relPath}`,
        kind: hasBridge ? 'link' : 'unread',
        channel: 'unread',
        hookLabel,
        title: doc.title,
        subtitle: [doc.platform || (doc.section === '_root' ? 'Root' : doc.section.replace(/^\d+_/, '')), normalizeAuthor(doc.author).name, doc.date]
          .filter(Boolean)
          .join(' · '),
        quote: doc.quote ?? null,
        bullets: doc.bullets ?? [],
        excerpt: doc.excerpt ?? '',
        tags: doc.tags ?? [],
        platform: doc.platform,
        author: normalizeAuthor(doc.author).name,
        date: doc.date,
        daysSince: days,
        readingMinutes: doc.readingMinutes ?? 1,
        relPath: doc.relPath,
        sourceUrl: doc.sourceUrl,
        wikiTargets: doc.wikiTargets ?? [],
        digestStatus: isCollected(doc) ? effectiveStatus(doc) : null,
        memory,
      }
    })
    .filter((item) => item.memory.deepCount === 0)
    .sort((a, b) => (b.wikiTargets.length - a.wikiTargets.length) || ((b.date ?? '').localeCompare(a.date ?? '')))

  const fadingPool = index.docs
    .filter((doc) => isActive(doc) && doc.type !== 'dashboard' && doc.type !== 'wiki-index' && !doc.name.startsWith('00_'))
    .map((doc) => ({ doc, memory: memoryFor(doc.relPath) }))
    .filter(({ memory }) => memory.tier === 'fading' || memory.tier === 'dormant')
    .sort((a, b) => (a.memory.retention ?? 1) - (b.memory.retention ?? 1))
    .map(({ doc, memory }) => ({
      id: `fading:${doc.relPath}`,
      kind: 'fading',
      channel: 'fading',
      hookLabel: memory.tier === 'dormant'
        ? `久未重温 · ${Math.round(memory.daysSinceRead ?? 0)} 天前精读`
        : `渐渐淡去 · 鲜活度 ${Math.round((memory.retention ?? 0.5) * 100)}%`,
      title: doc.title,
      subtitle: [doc.section === '_root' ? 'Root' : doc.section.replace(/^\d+_/, ''), doc.date].filter(Boolean).join(' · '),
      quote: doc.quote ?? null,
      bullets: doc.bullets ?? [],
      excerpt: doc.excerpt ?? '',
      tags: doc.tags ?? [],
      platform: doc.platform ?? null,
      author: normalizeAuthor(doc.author).name,
      date: doc.date,
      daysSince: daysSinceDate(doc.date),
      readingMinutes: doc.readingMinutes ?? 1,
      relPath: doc.relPath,
      sourceUrl: doc.sourceUrl,
      wikiTargets: doc.wikiTargets ?? [],
      digestStatus: doc.digestStatus ?? null,
      memory,
    }))

  const insightDocs = index.docs.filter((doc) => {
    if (!isActive(doc) || doc.type === 'dashboard' || doc.type === 'wiki-index' || doc.name.startsWith('00_')) return false
    if (layout.wikiDir || layout.inboxDir) {
      return inDir(doc, layout.wikiDir) || inDir(doc, layout.inboxDir)
    }
    return true
  })

  const insightCards = seededShuffle(
    insightDocs.map((doc) => {
      const memory = memoryFor(doc.relPath)
      const isInbox = inDir(doc, layout.inboxDir)
      const hookLabel = memory.tier === 'anchored'
        ? '常读基石 · 长期沉淀'
        : isInbox
          ? '收件箱灵感 · 待梳理'
          : '核心笔记 · 适合温故'
      return {
        id: `insight:${doc.relPath}`,
        kind: 'insight',
        channel: 'insight',
        hookLabel,
        title: doc.title,
        subtitle: [doc.section === '_root' ? 'Root' : doc.section.replace(/^\d+_/, ''), doc.date].filter(Boolean).join(' · '),
        quote: doc.quote ?? null,
        bullets: doc.bullets ?? [],
        excerpt: doc.excerpt ?? '',
        tags: doc.tags ?? [],
        platform: doc.platform ?? null,
        author: normalizeAuthor(doc.author).name,
        date: doc.date,
        daysSince: daysSinceDate(doc.date),
        readingMinutes: doc.readingMinutes ?? 1,
        relPath: doc.relPath,
        sourceUrl: doc.sourceUrl,
        wikiTargets: doc.wikiTargets ?? [],
        digestStatus: doc.digestStatus ?? null,
        memory,
      }
    }),
    numericSeed + 17,
  )

  const fadingCards = fadingPool.length > 0
    ? [...fadingPool, ...insightCards.filter((c) => !fadingPool.some((f) => f.relPath === c.relPath))]
    : insightCards

  let items
  if (channel === 'fading' || channel === 'insight') {
    items = fadingCards
  } else if (channel === 'unread' || channel === 'stale') {
    items = seededShuffle(unreadCards, numericSeed + 3)
  } else {
    const f = fadingCards
    const u = seededShuffle(unreadCards, numericSeed + 5)
    items = []
    const maxLen = Math.max(f.length, u.length)
    for (let i = 0; i < maxLen; i += 1) {
      if (f[i]) items.push(f[i])
      if (u[i]) items.push(u[i])
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    channel,
    seed: numericSeed,
    counts: {
      all: fadingCards.length + unreadCards.length,
      fading: fadingCards.length,
      fadingReal: fadingPool.length,
      unread: unreadCards.length,
      stale: unreadCards.length,
      insight: insightCards.length,
    },
    items: items.slice(0, 36),
  }
}

/* ------------------------------------------------------------------ Write-back */

async function writeAtomic(abs, content, expected) { await atomicWrite(abs, content, { expected }) }

function inlineComment(value) {
  let quote = null
  for (let i = 0; i < value.length; i++) {
    const char = value[i]
    if (quote === '"' && char === '\\') { i++; continue }
    if (quote === "'" && char === "'" && value[i + 1] === "'") { i++; continue }
    if (quote && char === quote) { quote = null; continue }
    if (!quote && (char === "'" || char === '"')) { quote = char; continue }
    if (!quote && char === '#' && (i === 0 || /\s/.test(value[i - 1]))) return value.slice(i)
  }
  return ''
}

export function applyDigestStatus(text, status) {
  const parsed = parseDocument(text)
  const eol = text.includes('\r\n') ? '\r\n' : '\n'
  const lines = text.split(/\r?\n/)
  if (parsed.frontmatterLines) {
    for (let i = 1; i < parsed.bodyLine - 1; i++) {
      const match = lines[i].match(/^digest_status\s*:\s*(.*)$/)
      if (!match) continue
      const comment = inlineComment(match[1])
      const block = /^[|>][+-]?(?:\d)?(?:\s|$)/.test(match[1])
      lines[i] = `digest_status: ${status}${comment ? ` ${comment}` : ''}`
      if (block) while (i + 1 < parsed.bodyLine - 1 && (/^\s/.test(lines[i + 1]) || !lines[i + 1])) lines.splice(i + 1, 1)
      return lines.join(eol)
    }
    lines.splice(parsed.bodyLine - 1, 0, `digest_status: ${status}`)
    return lines.join(eol)
  }
  return ['---', `digest_status: ${status}`, '---', '', text].join(eol)
}

function replaceStatusIcon(row, icon) {
  for (const existing of BOARD_ICONS) {
    if (row.includes(existing)) return row.replace(existing, icon)
  }
  return /^\|.*\|\s*$/.test(row) ? row.replace(/\|\s*$/, ` ${icon} |`) : row
}

async function syncBoard({ vaultRoot, boardRelPath, relPath, title, status }) {
  if (!boardRelPath) return { matched: false, updated: false }
  const boardAbs = resolveVaultFile(vaultRoot, boardRelPath).abs
  await assertRealPathInsideVault(vaultRoot, boardAbs, { allowMissing: true })
  return withFileLock(boardAbs, async () => {
  let text
  try {
    text = await readFile(boardAbs, 'utf8')
  } catch {
    return { matched: false, updated: false }
  }

  const eol = text.includes('\r\n') ? '\r\n' : '\n'
  const lines = text.split(/\r?\n/)
  const icon = DIGEST_LABELS[status]
  const pathCandidates = unique([
    relPath,
    relPath.replace(/\.md$/i, ''),
    basename(relPath),
    basename(relPath).replace(/\.md$/i, ''),
  ]).filter((candidate) => candidate.length >= 4)

  const rowsFor = (candidates) => {
    const hits = []
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i]
      if (!line.trim().startsWith('|')) continue
      if (candidates.some((candidate) => line.includes(candidate))) hits.push(i)
    }
    return hits
  }

  let rows = rowsFor(pathCandidates)
  const matched = rows.length > 0
  if (!rows.length && title && title.length >= 4) rows = rowsFor([title])
  if (!rows.length) return { matched, updated: false }

  let changed = false
  for (const index of rows) {
    const next = replaceStatusIcon(lines[index], icon)
    if (next !== lines[index]) {
      lines[index] = next
      changed = true
    }
  }

  const stamp = today()
  for (let i = 0; i < lines.length; i += 1) {
    if (/^\s*last_updated\s*:/.test(lines[i]) && !lines[i].includes(stamp)) {
      const indent = lines[i].match(/^\s*/)[0]
      lines[i] = `${indent}last_updated: ${stamp}`
      changed = true
    }
  }

  if (!changed) return { matched, updated: false }
  await writeAtomic(boardAbs, lines.join(eol), text)
  return { matched, updated: true }
  })
}

export async function updateDigestStatus({ vaultRoot, preset, paths, relPath, status } = {}) {
  if (!DIGEST_STATUSES.includes(status)) {
    throw httpError(400, `status 必须是 ${DIGEST_STATUSES.join(' / ')}，收到：${String(status)}`)
  }

  const { abs, relPath: rel } = resolveVaultFile(vaultRoot, relPath)
  await assertRealPathInsideVault(vaultRoot, abs)
  return withFileLock(abs, async () => {
  let text
  try {
    await assertRealPathInsideVault(vaultRoot, abs)
    text = await readFile(abs, 'utf8')
  } catch (error) {
    if (error?.status) throw error
    if (error && typeof error === 'object' && error.code === 'ENOENT') throw httpError(404, `文档不存在：${rel}`)
    throw httpError(500, `读取文档失败：${rel}（${describeCause(error)}）`)
  }

  const next = applyDigestStatus(text, status)
  if (next !== text) await writeAtomic(abs, next, text)
  const changed = next !== text
  invalidate()

  const index = await getIndex({ vaultRoot, preset, paths, force: true })
  const doc = index.byRelPath.get(rel)
  const board = index.layout?.digestBoard === rel ? { matched: false, updated: false } : await syncBoard({
    vaultRoot,
    boardRelPath: index.layout?.digestBoard,
    relPath: rel,
    title: doc?.title,
    status,
  })

  return {
    ok: true,
    relPath: rel,
    status,
    changed,
    updatedBoard: board.updated,
    boardMatched: board.matched,
  }
  })
}

export { listDocs }
