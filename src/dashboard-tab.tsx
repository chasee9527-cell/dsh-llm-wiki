import React from 'react'

import {
  ApiError,
  postVaultDigest,
  type DigestStatus,
  type MemoryTier,
  type RadarItem,
  type ResourceState,
  type VaultActivityHeatmap,
  type VaultDigestItem,
  type VaultFeed,
  type VaultFeedChannel,
  type VaultFeedItem,
  type VaultSectionStat,
  type VaultStats,
  type VaultTree,
} from './api'
import type { AskRequest } from './ask-panel'
import {
  AuthorsAndHeatmapCard,
  HomeGrowthStrip,
  PlatformDonutCard,
  SectionTreemapCard,
} from './home-charts'
import { HomeDailyFeed, type HeroStreamMode } from './home-daily-feed'
import { HomeFlowBoard, type FlowViewMode } from './home-flow-board'
import { HomeRadarReader } from './home-radar-reader'
import { HomeNewsTicker } from './home-news-ticker'
import { ErrorState, LoadingState } from './states'
import type { AtlasToastItem } from './toast'
import { useRadar, useVaultFeed, useVaultTree } from './use-vault'
import type { Translate } from './types'

function buildFallbackSections(tree: VaultTree | null): VaultSectionStat[] {
  if (!tree) return []
  const active = tree.sections.filter((sec) => !sec.isArchive && sec.count > 0)
  const total = active.reduce((sum, sec) => sum + sec.count, 0)
  return active
    .map((sec) => ({
      section: sec.dir,
      label: sec.label.replace(/^\d+_/, ''),
      count: sec.count,
      share: total > 0 ? Math.round((sec.count / total) * 1000) / 10 : 0,
      children: sec.children
        .filter((child) => child.count > 0)
        .sort((a, b) => b.count - a.count)
        .map((child) => ({ dir: child.dir, label: child.label, count: child.count })),
    }))
    .sort((a, b) => b.count - a.count)
}

function buildFallbackFeed(
  stats: VaultStats,
  channel: VaultFeedChannel,
  seed: number,
): VaultFeed {
  const shuffle = <T,>(arr: T[], s: number): T[] => {
    const out = [...arr]
    let st = (s || 20261128) >>> 0
    for (let i = out.length - 1; i > 0; i -= 1) {
      st = (Math.imul(st, 1664525) + 1013904223) >>> 0
      const j = st % (i + 1)
      ;[out[i], out[j]] = [out[j], out[i]]
    }
    return out
  }

  const unreadItems: VaultFeedItem[] = stats.digestItems.map((item) => ({
    id: `doc:${item.relPath}`,
    kind: item.wikiTargets.length > 0 ? 'link' : 'unread',
    channel: 'unread',
    hookLabel:
      item.wikiTargets.length > 0
        ? `待初遇 · 可联动 ${item.wikiTargets.length} 篇笔记`
        : `待初遇 · 约 ${item.readingMinutes ?? 3} 分钟精读`,
    title: item.title,
    subtitle: [item.platform, item.author, item.date].filter(Boolean).join(' · '),
    quote: item.quote ?? null,
    bullets: item.bullets ?? [],
    excerpt: item.excerpt || `来自 ${item.platform ?? '外部收录'} · 点击下方「去精读」查看全文。`,
    tags: item.tags ?? [],
    platform: item.platform,
    author: item.author,
    date: item.date,
    daysSince: item.daysSince ?? null,
    readingMinutes: item.readingMinutes ?? 2,
    relPath: item.relPath,
    sourceUrl: item.sourceUrl,
    wikiTargets: item.wikiTargets,
    digestStatus: item.digestStatus,
    memory: item.memory ?? null,
  }))

  const items = shuffle(unreadItems, seed + 3)

  return {
    generatedAt: new Date().toISOString(),
    channel,
    seed,
    counts: {
      all: unreadItems.length,
      fading: unreadItems.length,
      unread: unreadItems.length,
    },
    items: items.slice(0, 36),
  }
}

function buildFallbackHeatmap(stats: VaultStats): VaultActivityHeatmap {
  const counts = new Map<string, number>()
  for (const item of stats.digestItems) {
    const d = (item.date ?? '').slice(0, 10)
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) counts.set(d, (counts.get(d) ?? 0) + 1)
  }
  const end = new Date()
  end.setUTCHours(0, 0, 0, 0)
  const dayOfWeek = (end.getUTCDay() + 6) % 7
  const endSunday = new Date(end.getTime() + (6 - dayOfWeek) * 86_400_000)
  const startMonday = new Date(endSunday.getTime() - 83 * 86_400_000)
  const weeks: VaultActivityHeatmap['weeks'] = []
  let totalInWindow = 0
  let activeDays = 0
  let peakDate: string | null = null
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
      const tier = (count === 0 ? 0 : count === 1 ? 1 : count <= 2 ? 2 : count <= 4 ? 3 : 4) as 0 | 1 | 2 | 3 | 4
      days.push({ date: iso, count, tier, future: cur.getTime() > end.getTime() })
    }
    weeks.push(days)
  }
  return { weeks, totalInWindow, activeDays, peakDate, peakCount }
}

export function DashboardTab({
  t,
  state,
  busy,
  refreshNonce,
  onRetry,
  onOpenDoc,
  onOpenSection,
  onAsk,
  onChanged,
  onToast,
}: {
  t: Translate
  state: ResourceState<VaultStats>
  busy: boolean
  refreshNonce: number
  onRetry: () => void
  onOpenDoc: (relPath: string) => void
  onOpenSection: (sectionDir: string) => void
  onSearchTag: (query: string) => void
  onAsk: (request: AskRequest) => void
  onChanged: () => void
  onToast: (toast: Omit<AtlasToastItem, 'id'>) => void
}) {
  const heroAnchorRef = React.useRef<HTMLDivElement | null>(null)
  const flowAnchorRef = React.useRef<HTMLDivElement | null>(null)

  const [viewMode, setViewModeState] = React.useState<FlowViewMode>(() => {
    try {
      const saved = window.localStorage.getItem('dsh-llm-wiki:flow-view')
      if (saved === 'grid' || saved === 'board' || saved === 'list') return saved
    } catch {
      // ignore
    }
    return 'grid'
  })
  const setViewMode = React.useCallback((next: FlowViewMode) => {
    setViewModeState(next)
    try {
      window.localStorage.setItem('dsh-llm-wiki:flow-view', next)
    } catch {
      // ignore
    }
  }, [])

  const [heroMode, setHeroModeState] = React.useState<HeroStreamMode>(() => {
    try {
      const saved = window.localStorage.getItem('dsh-llm-wiki:hero-mode')
      if (saved === 'radar' || saved === 'fading' || saved === 'unread') return saved
    } catch {
      // ignore
    }
    return 'radar'
  })
  const setHeroMode = React.useCallback((next: HeroStreamMode) => {
    setHeroModeState(next)
    try {
      window.localStorage.setItem('dsh-llm-wiki:hero-mode', next)
    } catch {
      // ignore
    }
  }, [])

  const [analyticsOpen, setAnalyticsOpen] = React.useState(false)
  const [memoryFilter, setMemoryFilter] = React.useState<'all' | MemoryTier>('all')
  const [platform, setPlatform] = React.useState<string | null>(null)
  const [author, setAuthor] = React.useState<string | null>(null)
  const [pending, setPending] = React.useState<string | null>(null)
  const [error, setError] = React.useState('')

  const [feedSeed, setFeedSeed] = React.useState(0)
  const feedChannel: VaultFeedChannel = heroMode === 'radar' ? 'fading' : heroMode
  const feed = useVaultFeed(feedChannel, feedSeed, refreshNonce)
  const [radarDate, setRadarDate] = React.useState('')
  const [reading, setReading] = React.useState<{ item: RadarItem; date: string } | null>(null)
  const radar = useRadar(refreshNonce, radarDate)
  const tree = useVaultTree(refreshNonce)

  const stats = state.status === 'ready' ? state.data : null
  const radarData = radar.state.status === 'ready' ? radar.state.data : null
  const treeData = tree.state.status === 'ready' ? tree.state.data : null

  const effectiveSections = React.useMemo(() => {
    if (!stats) return []
    return stats.bySection?.length ? stats.bySection : buildFallbackSections(treeData)
  }, [stats, treeData])

  const effectiveHeatmap = React.useMemo(() => {
    if (!stats) return undefined
    return stats.activityHeatmap ?? buildFallbackHeatmap(stats)
  }, [stats])

  const effectiveFeedState = React.useMemo<ResourceState<VaultFeed>>(() => {
    if (feed.state.status === 'ready') return feed.state
    if (stats && feed.state.status === 'error') {
      return {
        status: 'ready',
        data: buildFallbackFeed(stats, feedChannel, feedSeed),
      }
    }
    return feed.state
  }, [feed.state, stats, feedChannel, feedSeed])

  const scrollToFlow = React.useCallback(() => {
    flowAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const focusRadar = React.useCallback(() => {
    setHeroMode('radar')
    heroAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [setHeroMode])

  const selectPlatformWithFeedback = React.useCallback(
    (next: string | null) => {
      setPlatform(next)
      if (!next || !stats) return
      const count = stats.digestItems.filter((item) => (item.platform ?? '未标注') === next).length
      onToast({
        tone: 'info',
        message: `已按平台筛选「${next}」· ${count} 篇`,
        actionLabel: '查看列表',
        onAction: scrollToFlow,
      })
    },
    [stats, onToast, scrollToFlow],
  )

  const selectAuthorWithFeedback = React.useCallback(
    (next: string | null) => {
      setAuthor(next)
      if (!next || !stats) return
      const count = stats.digestItems.filter((item) => item.author === next).length
      onToast({
        tone: 'info',
        message: `已按作者筛选「${next}」· ${count} 篇`,
        actionLabel: '查看列表',
        onAction: scrollToFlow,
      })
    },
    [stats, onToast, scrollToFlow],
  )

  const handleSelectMemoryFilter = React.useCallback(
    (next: 'all' | MemoryTier) => {
      setMemoryFilter(next)
      if (next !== 'all' && viewMode === 'board') {
        setViewMode('grid')
      }
    },
    [viewMode, setViewMode],
  )

  if (state.status === 'loading') return <LoadingState t={t} labelKey="dashboard.loading" />
  if (state.status === 'error' || !stats) {
    return (
      <ErrorState
        t={t}
        message={state.status === 'error' ? state.message : '数据不可用'}
        hint={state.status === 'error' ? state.hint : undefined}
        onRetry={onRetry}
      />
    )
  }

  const filteredItems = stats.digestItems.filter((item) => {
    if (viewMode !== 'board' && memoryFilter !== 'all') {
      const tier = item.memory?.tier ?? 'unread'
      if (memoryFilter === 'fading') {
        if (tier !== 'fading' && tier !== 'dormant') return false
      } else if (tier !== memoryFilter) {
        return false
      }
    }
    if (platform && (item.platform ?? '未标注') !== platform) return false
    if (author && item.author !== author) return false
    return true
  })

  async function changeStatus(item: VaultDigestItem, next: DigestStatus) {
    if (item.digestStatus === next) return
    const prev = item.digestStatus
    setPending(item.relPath)
    setError('')
    try {
      await postVaultDigest(item.relPath, next)
      onChanged()
      const label = next === 'linked' ? '已关联' : next === 'practiced' ? '已实战' : '待消化'
      onToast({
        tone: 'success',
        message: `已将《${item.title.slice(0, 18)}${item.title.length > 18 ? '…' : ''}》标为「${label}」`,
        actionLabel: '撤销',
        onAction: () => {
          postVaultDigest(item.relPath, prev)
            .then(() => {
              onChanged()
              onToast({ tone: 'info', message: '已撤销状态变更' })
            })
            .catch(() => {})
        },
      })
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : String(cause))
    } finally {
      setPending(null)
    }
  }

  function askAbout(item: VaultDigestItem) {
    onAsk({
      mode: 'ask',
      text: item.title,
      fieldText: '',
      cardId: item.relPath,
      field: '',
      card: item.title,
      question: '',
      context: item.excerpt ?? '',
      sourceType: 'vault-doc',
      docPath: item.relPath,
      initialAsk: t('dashboard.quizPrompt'),
    })
  }

  return (
    <div className="atlas-home" aria-busy={busy}>
      {reading ? (
        <HomeRadarReader
          item={reading.item}
          date={reading.date}
          onBack={() => setReading(null)}
          onOpenDoc={onOpenDoc}
          onChanged={onChanged}
          onRefresh={radar.reload}
          onToast={onToast}
        />
      ) : (
        <>
          <div ref={heroAnchorRef} className="atlas-home__hero is-fullwidth">
            <HomeDailyFeed
              t={t}
              mode={heroMode}
              onModeChange={setHeroMode}
              feedState={effectiveFeedState}
              radarState={radar.state}
              busy={feed.busy || radar.busy}
              onShuffle={() => setFeedSeed((prev) => (prev ? prev + 137 : Date.now() % 100000))}
              onRefreshRadar={radar.reload}
              onRadarDate={setRadarDate}
              onReadRadar={(item, date) => setReading({ item, date })}
              onOpenDoc={onOpenDoc}
              onAsk={onAsk}
              onChanged={onChanged}
              onToast={onToast}
            />
          </div>

          <HomeNewsTicker
            items={radarData?.tickerItems || []}
            busy={radar.busy}
            onRefresh={radar.reload}
          />

          <HomeGrowthStrip
            t={t}
            stats={{ ...stats, bySection: effectiveSections }}
            radar={radarData}
            activeMemory={memoryFilter}
            analyticsOpen={analyticsOpen}
            onSelectMemory={handleSelectMemoryFilter}
            onFocusRadar={focusRadar}
            onOpenSection={onOpenSection}
            onToggleAnalytics={() => setAnalyticsOpen((open) => !open)}
          />

          <div className={`atlas-analytics-drawer${analyticsOpen ? ' is-open' : ''}`} aria-hidden={!analyticsOpen}>
            <div className="atlas-analytics-drawer__inner">
              <div className="atlas-analytics-stack">
                <div className="atlas-home__charts">
                  <SectionTreemapCard
                    t={t}
                    sections={effectiveSections}
                    onOpenSection={onOpenSection}
                  />

                  <PlatformDonutCard
                    t={t}
                    platforms={stats.byPlatform}
                    totalCollected={stats.kpi.collected}
                    digestionRate={stats.kpi.digestionRate}
                    activePlatform={platform}
                    onSelectPlatform={selectPlatformWithFeedback}
                  />

                  <AuthorsAndHeatmapCard
                    t={t}
                    authors={stats.byAuthor}
                    heatmap={effectiveHeatmap}
                    activeAuthor={author}
                    onSelectAuthor={selectAuthorWithFeedback}
                  />
                </div>
              </div>
            </div>
          </div>

          <div ref={flowAnchorRef}>
            <HomeFlowBoard
              t={t}
              items={filteredItems}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              memoryFilter={memoryFilter}
              onMemoryFilterChange={handleSelectMemoryFilter}
              activePlatform={platform}
              activeAuthor={author}
              onClearFilters={() => {
                setPlatform(null)
                setAuthor(null)
                setMemoryFilter('all')
              }}
              pendingPath={pending}
              error={error}
              onOpenDoc={onOpenDoc}
              onAsk={askAbout}
              onChangeStatus={changeStatus}
            />
          </div>
        </>
      )}
    </div>
  )
}
