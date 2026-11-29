/**
 * Client-side API wrapper for `dsh-llm-wiki` host endpoints (`/api/llm-wiki`).
 */

const BASE = '/api/llm-wiki'

export type ResourceState<T> =
  | { status: 'loading' }
  | { status: 'ready'; data: T }
  | { status: 'error'; message: string; hint?: string }

export class ApiError extends Error {
  status: number
  hint?: string

  constructor(status: number, message: string, hint?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.hint = hint
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${BASE}${path}`, {
      headers: { accept: 'application/json' },
      ...init,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new ApiError(0, '无法连接 Host 接口', '请确认 dsh-llm-wiki 插件 Host 端已启用。')
  }

  const text = await response.text()
  let body: unknown = null
  if (text) {
    try {
      body = JSON.parse(text)
    } catch {
      throw new ApiError(response.status, '响应不是合法 JSON')
    }
  }

  if (!response.ok) {
    const payload = body as { message?: string; hint?: string } | null
    throw new ApiError(
      response.status,
      payload?.message ?? `HTTP ${response.status} ${response.statusText}`,
      payload?.hint,
    )
  }

  return body as T
}

/* ---------- Vault ---------- */

export type DigestStatus = 'ingested' | 'linked' | 'practiced'

export type VaultMeta = {
  relPath: string
  name: string
  title: string
  section: string
  type: string | null
  platform: string | null
  author: string | null
  date: string | null
  publishDate: string | null
  ingestedDate: string | null
  sourceUrl: string | null
  wikiTargets: string[]
  tags?: string[]
  digestStatus: DigestStatus | null
  collected: boolean
  excerpt: string
  readingMinutes?: number
  mtimeMs: number
}

export type VaultList = { total: number; truncated: boolean; items: VaultMeta[] }

export type VaultTreeNode = {
  id: string
  dir: string
  label: string
  count: number
}

export type VaultTreeSection = VaultTreeNode & {
  isArchive?: boolean
  children: VaultTreeNode[]
}

export type VaultTree = {
  vaultRoot: string
  mode?: 'llm-wiki' | 'generic'
  updatedAt: string
  docCount: number
  sections: VaultTreeSection[]
}

export type VaultWikiLink = { target: string; relPath: string | null }
export type VaultBacklink = { relPath: string; title: string; section: string }

export type VaultDoc = {
  relPath: string
  title: string
  meta: VaultMeta
  frontmatter: Record<string, unknown>
  content: string
  hasFrontmatter: boolean
  resolvedLinks: Array<VaultWikiLink & { raw?: string }>
  wikiTargets: VaultWikiLink[]
  backlinks: VaultBacklink[]
}

export type MemoryTier = 'unread' | 'fresh' | 'fading' | 'dormant' | 'anchored'

export type DocMemoryState = {
  tier: MemoryTier
  retention: number | null
  stabilityDays: number
  daysSinceRead: number | null
  skimCount: number
  deepCount: number
  totalActiveSec: number
  maxScrollPct: number
  lastReadAt: string | null
}

export type VaultTelemetrySummary = {
  trackedDocs: number
  deepDocsCount: number
  totalDeepSessions: number
  totalActiveSec: number
  weekActiveSec: number
  memoryCounts: {
    anchored: number
    fresh: number
    fading: number
    dormant: number
  }
  memoryOverview?: {
    unread: number
    anchored: number
    fresh: number
    fading: number
    dormant: number
  }
  topReadDocs?: Array<{
    relPath: string
    title: string
    section: string
    memory: DocMemoryState
  }>
}

export type VaultTelemetry = {
  updatedAt: string
  thresholds: { skimSec: number; deepSec: number }
  summary: VaultTelemetrySummary
  docs: Record<string, DocMemoryState>
}

export type RadarSource = {
  id: string
  name: string
  platform: string
  author: string
  url: string
  kind: 'aihot' | 'rss' | 'atom'
  enabled: boolean
  note?: string
}

export type RadarRelation = {
  relPath: string | null
  title: string
  relation: 'corroborates' | 'extends' | 'contrasts' | 'novel'
  reason: string
}

export type RadarItem = {
  id: string
  title: string
  originalTitle?: string
  url: string
  aihotUrl?: string | null
  platform: string
  author: string
  sourceId: string
  sourceName: string
  publishedAt: string | null
  fetchedAt: string
  status: 'pending' | 'later' | 'dismissed' | 'ingested'
  aiGuide?: string
  aiScore?: number | null
  recommendReason?: string
  knowledgeCategory?: 'tip' | 'paper' | 'opinion'
  sourceType?: 'aihot' | 'rss'
  articleType?: string
  category: string
  signalScore: number
  readingMinutes: number
  coreProblem?: string
  summary: string
  takeaways: string[]
  relations: RadarRelation[]
  evaluatedBy: 'llm' | 'aihot-curated' | 'rules'
}

export type RadarPatrolSummary = {
  at: string
  manual: boolean
  sourcesChecked: number
  sourcesFailed: Array<{ id: string; name: string; error: string }>
  fetchedCount: number
  evaluatedCount: number
  addedCount: number
  filteredCount: number
}

export type RadarDetail = {
  toc: Array<{ id: string; title: string }>
  aiScore: number | null
  aiGuide: string
  recommendReason: string
  hasFullBody: boolean
  chineseBody: string
  originalBody: string
  error?: string | null
}

export type RadarAnalysis = {
  summary: string | null
  relations: RadarRelation[]
  degraded?: boolean
  errorReason?: string | null
  routedPartitions?: string[]
  scannedCards?: number
}

export type TickerItem = {
  title: string
  category: string
  categoryLabel: string
  source: string
  aihotUrl: string
  url: string
}

export type RadarData = {
  date: string
  dates: Array<{ date: string; pending: number }>
  tickerItems: TickerItem[]
  updatedAt: string
  schedule: { enabled: boolean; hour: number; minute: number }
  lastPatrolAt: string | null
  lastPatrolDate: string | null
  lastPatrolSummary: RadarPatrolSummary | null
  patrolRunning: boolean
  counts: {
    pending: number
    later: number
    total: number
    sourcesEnabled: number
    filteredRecent: number
  }
  sources: RadarSource[]
  items: RadarItem[]
  filteredLog: Array<{
    title: string
    url: string
    sourceName: string
    reason: string
    filteredAt: string
  }>
}

export type VaultDigestItem = {
  relPath: string
  title: string
  platform: string | null
  author: string | null
  date: string | null
  daysSince?: number | null
  sourceUrl: string | null
  wikiTargets: string[]
  tags?: string[]
  excerpt?: string
  quote?: string | null
  bullets?: string[]
  readingMinutes?: number
  digestStatus: DigestStatus
  platformFromBoard: boolean
  memory?: DocMemoryState | null
}

export type VaultSectionStat = {
  section: string
  label: string
  count: number
  share: number
  children: Array<{ dir: string; label: string; count: number }>
}

export type VaultWordMatrixEntry = {
  text: string
  count: number
  query: string
  kind: 'tag' | 'concept'
  isCenter: boolean
}

export type VaultWordMatrix = {
  center: { text: string; count: number; query: string }
  words: VaultWordMatrixEntry[]
  totalTagDocs: number
}

export type VaultActivityHeatmap = {
  weeks: Array<Array<{ date: string; count: number; tier: 0 | 1 | 2 | 3 | 4; future?: boolean }>>
  totalInWindow: number
  activeDays: number
  peakDate: string | null
  peakCount: number
}

export type VaultFeedChannel = 'all' | 'fading' | 'unread' | 'stale' | 'insight'

export type VaultFeedItem = {
  id: string
  kind: 'fading' | 'unread' | 'stale' | 'link' | 'insight'
  channel: 'fading' | 'unread' | 'stale' | 'insight'
  hookLabel: string
  title: string
  subtitle: string
  quote: string | null
  bullets: string[]
  excerpt: string
  tags: string[]
  platform: string | null
  author: string | null
  date: string | null
  daysSince: number | null
  readingMinutes: number
  relPath: string | null
  sourceUrl: string | null
  wikiTargets: string[]
  digestStatus: DigestStatus | null
  memory?: DocMemoryState | null
}

export type VaultFeed = {
  generatedAt: string
  channel: VaultFeedChannel
  seed: number
  counts: Record<string, number>
  items: VaultFeedItem[]
}

export type VaultStats = {
  generatedAt: string
  vaultRoot: string
  mode?: 'llm-wiki' | 'generic'
  kpi: {
    mode?: 'llm-wiki' | 'generic'
    docCount: number
    activeNotes: number
    inboxPending: number
    rawCount: number
    collected: number
    backlog: number
    digested: number
    digestionRate: number
    statusCounts: Record<DigestStatus, number>
    board: {
      relPath: string | null
      exists: boolean
      updatedAt: string | null
      rows: number
      filled: number
    }
  }
  bySection?: VaultSectionStat[]
  byPlatform: Array<{
    platform: string
    count: number
    digested: number
    lastDate: string | null
    share: number
  }>
  byAuthor: Array<{
    author: string
    handles: string[]
    count: number
    digested?: number
    digestRate: number
    platform: string | null
    lastDate: string | null
  }>
  wordMatrix?: VaultWordMatrix
  activityHeatmap?: VaultActivityHeatmap
  digestItems: VaultDigestItem[]
  telemetry?: VaultTelemetrySummary
  telemetryDocs?: Record<string, DocMemoryState>
}

export function fetchVaultTree(signal?: AbortSignal): Promise<VaultTree> {
  return request<VaultTree>('/vault/tree', { signal })
}

export function fetchVaultList(
  params: { section?: string; platform?: string; author?: string; status?: string; q?: string },
  signal?: AbortSignal,
): Promise<VaultList> {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value && value !== 'all') search.set(key, value)
  }
  const query = search.toString()
  return request<VaultList>(`/vault/list${query ? `?${query}` : ''}`, { signal })
}

export function fetchVaultDoc(relPath: string, signal?: AbortSignal): Promise<VaultDoc> {
  return request<VaultDoc>(`/vault/doc?path=${encodeURIComponent(relPath)}`, { signal })
}

export function fetchVaultStats(signal?: AbortSignal): Promise<VaultStats> {
  return request<VaultStats>('/vault/stats', { signal })
}

export function fetchVaultFeed(
  params: { channel?: VaultFeedChannel; seed?: number } = {},
  signal?: AbortSignal,
): Promise<VaultFeed> {
  const search = new URLSearchParams()
  if (params.channel && params.channel !== 'all') search.set('channel', params.channel)
  if (params.seed) search.set('seed', String(params.seed))
  const query = search.toString()
  return request<VaultFeed>(`/vault/feed${query ? `?${query}` : ''}`, { signal })
}

export function postVaultDigest(
  relPath: string,
  status: DigestStatus,
): Promise<{ ok: boolean; relPath: string; status: DigestStatus; changed: boolean; updatedBoard: boolean }> {
  return request('/vault/digest', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ relPath, status }),
  })
}

export function postVaultRefresh(): Promise<{ ok: boolean; docCount: number; updatedAt: string }> {
  return request('/vault/refresh', { method: 'POST', headers: { accept: 'application/json' } })
}

export function fetchVaultTelemetry(signal?: AbortSignal): Promise<VaultTelemetry> {
  return request<VaultTelemetry>('/vault/telemetry', { signal })
}

export function postVaultTelemetry(
  payload: { relPath: string; activeSec: number; maxScrollPct: number },
  options?: { keepalive?: boolean },
): Promise<{ recorded: boolean; relPath: string; state: DocMemoryState }> {
  return request('/vault/telemetry', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(payload),
    keepalive: options?.keepalive,
  })
}

export function fetchRadar(signal?: AbortSignal, date?: string): Promise<RadarData> {
  return request<RadarData>(`/radar${date ? `?date=${encodeURIComponent(date)}` : ''}`, { signal })
}

export function fetchRadarItem(
  id: string,
  date: string,
  signal?: AbortSignal,
): Promise<RadarItem & { detail: RadarDetail }> {
  return request(`/radar/item?id=${encodeURIComponent(id)}&date=${encodeURIComponent(date)}`, { signal })
}

export function analyzeRadar(
  id: string,
  date: string,
  signal?: AbortSignal,
  force = false,
): Promise<RadarAnalysis> {
  return request('/radar/analyze', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id, date, force }),
    signal,
  })
}

export function postRadarPatrol(): Promise<{ ok: boolean; summary: RadarPatrolSummary; radar: RadarData }> {
  return request('/radar/patrol', { method: 'POST', headers: { accept: 'application/json' } })
}

export function putRadarSources(payload: {
  sources?: RadarSource[]
  schedule?: { enabled: boolean; hour: number; minute: number }
}): Promise<RadarData> {
  return request<RadarData>('/radar/sources', {
    method: 'PUT',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function postRadarDecide(
  id: string,
  action: 'ingest' | 'later' | 'dismiss',
): Promise<{
  ok: boolean
  action: string
  id: string
  relPath: string | null
  boardUpdated: boolean
  fullTextFetched?: boolean
  contentProvenance?: 'extracted' | 'summary'
  distilledBy?: string | null
  radar: RadarData
}> {
  return request('/radar/decide', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ id, action }),
  })
}
