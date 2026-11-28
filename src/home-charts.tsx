import React from 'react'
import {
  RiArchiveStackLine,
  RiBarChartGroupedLine,
  RiBookReadLine,
  RiCalendarCheckLine,
  RiFileList3Line,
  RiMindMap,
  RiPieChart2Line,
  RiRadarLine,
  RiUserStarLine,
} from '@remixicon/react'

import { ButtonGroup, ButtonGroupItem } from './components/base/buttons/button-group'
import { Chip } from './components/base/badges/chip'
import { Counter } from './components/base/badges/counter'
import { useCountUp } from './hooks/use-count-up'

import type { MemoryTier, RadarData, VaultActivityHeatmap, VaultSectionStat, VaultStats } from './api'
import { formatReadingDuration } from './memory-meta'
import type { Translate } from './types'

/** 统一暖石矿石系数据色阶（走 CSS Token，明暗主题自动校准，告别彩虹乱色） */
const CHART_PALETTE = [
  { fill: 'var(--atlas-chart-1)', soft: 'color-mix(in srgb, var(--atlas-chart-1) 13%, transparent)' },
  { fill: 'var(--atlas-chart-2)', soft: 'color-mix(in srgb, var(--atlas-chart-2) 10%, transparent)' },
  { fill: 'var(--atlas-chart-3)', soft: 'color-mix(in srgb, var(--atlas-chart-3) 14%, transparent)' },
  { fill: 'var(--atlas-chart-4)', soft: 'color-mix(in srgb, var(--atlas-chart-4) 13%, transparent)' },
  { fill: 'var(--atlas-chart-5)', soft: 'color-mix(in srgb, var(--atlas-chart-5) 13%, transparent)' },
  { fill: 'var(--atlas-chart-6)', soft: 'color-mix(in srgb, var(--atlas-chart-6) 13%, transparent)' },
]

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const animated = useCountUp(value, 680)
  return (
    <>
      {Math.round(animated)}
      {suffix}
    </>
  )
}

/* ------------------------------------------ Gentle 4-Card Growth Strip */

export function HomeGrowthStrip({
  t,
  stats,
  radar,
  activeMemory,
  analyticsOpen,
  onSelectMemory,
  onFocusRadar,
  onOpenSection,
  onToggleAnalytics,
}: {
  t: Translate
  stats: VaultStats
  radar: RadarData | null
  activeMemory: 'all' | MemoryTier
  analyticsOpen: boolean
  onSelectMemory: (tier: 'all' | MemoryTier) => void
  onFocusRadar: () => void
  onOpenSection: (section: string) => void
  onToggleAnalytics: () => void
}) {
  const { kpi, telemetry } = stats
  const deepDocs = telemetry?.deepDocsCount ?? 0
  const weekSec = telemetry?.weekActiveSec ?? 0
  const mem = telemetry?.memoryCounts ?? { anchored: 0, fresh: 0, fading: 0, dormant: 0 }
  const totalMemTracked = mem.anchored + mem.fresh + mem.fading + mem.dormant
  const fadingTotal = mem.fading + mem.dormant
  const radarPending = radar?.counts.pending ?? 0
  const radarSources = radar?.counts.sourcesEnabled ?? 6
  const scheduleHour = radar?.schedule?.hour ?? 21

  return (
    <div className="atlas-growth-strip">
      {/* 1. 精读沉淀（无欠债百分比、无红字焦虑） */}
      <button
        type="button"
        className={`atlas-kpi-card${activeMemory === 'anchored' ? ' is-active' : ''}`}
        onClick={() => onSelectMemory(activeMemory === 'anchored' ? 'all' : 'anchored')}
      >
        <div className="atlas-kpi-card__top">
          <span className="atlas-kpi-card__icon">
            <RiBookReadLine className="size-4" aria-hidden />
          </span>
          <span className="atlas-kpi-card__label">{t('home.stripDepth')}</span>
        </div>
        <div className="atlas-kpi-card__main">
          <strong className="atlas-kpi-card__val">
            <AnimatedNumber value={deepDocs} />
            <span className="atlas-kpi-card__denom"> 篇</span>
          </strong>
          {weekSec >= 60 ? (
            <Chip variant="caption" color="soft">
              本周 {formatReadingDuration(weekSec)}
            </Chip>
          ) : (
            <Chip variant="caption" color="soft">
              ≥ 1m 记精读
            </Chip>
          )}
        </div>
        <span className="atlas-kpi-card__sub">
          {deepDocs > 0
            ? `累计精读 ${telemetry?.totalDeepSessions ?? deepDocs} 次 · 20s 浅览 / 60s 精读`
            : '按你的节奏静心阅读，系统静默记录沉淀'}
        </span>
      </button>

      {/* 2. 艾宾浩斯记忆曲线分布 */}
      <button
        type="button"
        className={`atlas-kpi-card${activeMemory === 'fading' ? ' is-active' : ''}`}
        onClick={() => onSelectMemory(activeMemory === 'fading' ? 'all' : 'fading')}
      >
        <div className="atlas-kpi-card__top">
          <span className="atlas-kpi-card__icon">
            <RiMindMap className="size-4" aria-hidden />
          </span>
          <span className="atlas-kpi-card__label">{t('home.stripMemory')}</span>
        </div>
        <div className="atlas-kpi-card__main">
          <strong className="atlas-kpi-card__val">
            <AnimatedNumber value={fadingTotal > 0 ? fadingTotal : mem.fresh + mem.anchored} />
            <span className="atlas-kpi-card__denom">
              {fadingTotal > 0 ? ' 篇适合温故' : ' 篇已入曲线'}
            </span>
          </strong>
          {mem.anchored > 0 && (
            <Chip variant="caption" color="lime">
              基石 {mem.anchored}
            </Chip>
          )}
        </div>
        <div className="atlas-kpi-microbar" aria-hidden="true">
          {totalMemTracked > 0 ? (
            <>
              {mem.anchored > 0 && <i style={{ width: `${(mem.anchored / totalMemTracked) * 100}%`, background: 'var(--atlas-ok)' }} />}
              {mem.fresh > 0 && <i style={{ width: `${(mem.fresh / totalMemTracked) * 100}%`, background: 'var(--atlas-chart-3)' }} />}
              {mem.fading > 0 && <i style={{ width: `${(mem.fading / totalMemTracked) * 100}%`, background: 'var(--atlas-accent)' }} />}
              {mem.dormant > 0 && <i style={{ width: `${(mem.dormant / totalMemTracked) * 100}%`, background: 'var(--atlas-chart-5)' }} />}
            </>
          ) : (
            <i style={{ width: '100%', background: 'var(--atlas-track)' }} />
          )}
        </div>
        <span className="atlas-kpi-card__sub">
          基石 {mem.anchored} · 鲜活 {mem.fresh} · 淡去 {fadingTotal}
        </span>
      </button>

      {/* 3. 每日干货雷达 */}
      <button type="button" className="atlas-kpi-card" onClick={onFocusRadar}>
        <div className="atlas-kpi-card__top">
          <span className="atlas-kpi-card__icon">
            <RiRadarLine className="size-4" aria-hidden />
          </span>
          <span className="atlas-kpi-card__label">{t('home.stripRadar')}</span>
        </div>
        <div className="atlas-kpi-card__main">
          <strong className="atlas-kpi-card__val">
            {radarPending > 0 ? (
              <>
                <AnimatedNumber value={radarPending} />
                <span className="atlas-kpi-card__denom"> 篇待审</span>
              </>
            ) : (
              <>
                {String(scheduleHour).padStart(2, '0')}:00
                <span className="atlas-kpi-card__denom"> 巡检</span>
              </>
            )}
          </strong>
          <Chip variant="caption" color={radarPending > 0 ? 'orange' : 'soft'}>
            {radarSources} 个信源
          </Chip>
        </div>
        <span className="atlas-kpi-card__sub">
          过滤快讯噪音 · 自动关联已有 Wiki 互证
        </span>
      </button>

      {/* 4. 全库概览 & 统计透视按需展开 */}
      <div className={`atlas-kpi-card atlas-kpi-card--split${analyticsOpen ? ' is-active' : ''}`}>
        <div
          role="button"
          tabIndex={0}
          className="flex flex-1 flex-col gap-1.5 text-left"
          onClick={() => onOpenSection('all')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onOpenSection('all')
            }
          }}
        >
          <div className="atlas-kpi-card__top">
            <span className="atlas-kpi-card__icon">
              <RiFileList3Line className="size-4" aria-hidden />
            </span>
            <span className="atlas-kpi-card__label">{t('home.stripVault')}</span>
          </div>
          <div className="atlas-kpi-card__main">
            <strong className="atlas-kpi-card__val">
              <AnimatedNumber value={kpi.activeNotes} />
            </strong>
            <span className="atlas-kpi-card__meta">
              收件箱 {kpi.inboxPending} · 收录 {kpi.collected}（消化 {kpi.digestionRate}%）
            </span>
          </div>
        </div>
        <button
          type="button"
          className={`atlas-analytics-toggle${analyticsOpen ? ' is-open' : ''}`}
          aria-expanded={analyticsOpen}
          onClick={onToggleAnalytics}
        >
          <RiBarChartGroupedLine className="size-3.5" aria-hidden />
          {analyticsOpen ? t('home.analyticsOpen') : t('home.analyticsClosed')}
        </button>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------- Treemap Card */

type Rect = { x: number; y: number; w: number; h: number; item: VaultSectionStat; idx: number }

/** 递归二分矩形树图（Binary Treemap）：比例严格保真，宽高比均衡，无外部图表依赖。 */
function computeTreemap(items: VaultSectionStat[], width: number, height: number): Rect[] {
  const valid = items.filter((item) => item.count > 0)
  if (!valid.length) return []

  const result: Rect[] = []
  function partition(
    slice: Array<{ item: VaultSectionStat; idx: number }>,
    x: number,
    y: number,
    w: number,
    h: number,
  ) {
    if (slice.length === 1) {
      result.push({ x, y, w, h, item: slice[0].item, idx: slice[0].idx })
      return
    }
    const total = slice.reduce((acc, s) => acc + s.item.count, 0)
    let running = 0
    let split = 1
    for (let i = 0; i < slice.length - 1; i += 1) {
      running += slice[i].item.count
      split = i + 1
      if (running >= total / 2) break
    }
    const left = slice.slice(0, split)
    const right = slice.slice(split)
    const leftRatio = left.reduce((acc, s) => acc + s.item.count, 0) / total

    if (w >= h) {
      const lw = w * leftRatio
      partition(left, x, y, lw, h)
      partition(right, x + lw, y, w - lw, h)
    } else {
      const lh = h * leftRatio
      partition(left, x, y, w, lh)
      partition(right, x, y + lh, w, h - lh)
    }
  }

  partition(
    valid.map((item, idx) => ({ item, idx })),
    0,
    0,
    width,
    height,
  )
  return result
}

export function SectionTreemapCard({
  t,
  sections,
  onOpenSection,
}: {
  t: Translate
  sections: VaultSectionStat[]
  onOpenSection: (section: string) => void
}) {
  const [hovered, setHovered] = React.useState<VaultSectionStat | null>(null)
  const rects = React.useMemo(() => computeTreemap(sections, 100, 100), [sections])

  return (
    <section className="atlas-bento-card">
      <header className="atlas-bento-card__head">
        <div className="flex items-center gap-2">
          <RiArchiveStackLine className="size-4 text-[var(--atlas-muted)]" aria-hidden />
          <h3 className="atlas-bento-card__title">{t('dashboard.sections')}</h3>
        </div>
        <span className="atlas-bento-card__caption">
          {hovered ? `${hovered.label} · ${hovered.count} 篇 (${hovered.share}%)` : `${sections.length} 个活跃分区`}
        </span>
      </header>

      <div className="atlas-treemap">
        {rects.map((rect) => {
          const palette = CHART_PALETTE[rect.idx % CHART_PALETTE.length]
          const isSmall = rect.w < 22 || rect.h < 22
          const isHovered = hovered?.section === rect.item.section
          return (
            <button
              key={rect.item.section}
              type="button"
              className={`atlas-treemap__cell${isSmall ? ' is-compact' : ''}${isHovered ? ' is-hovered' : ''}`}
              style={{
                left: `${rect.x}%`,
                top: `${rect.y}%`,
                width: `${rect.w}%`,
                height: `${rect.h}%`,
                ['--cell-fill' as string]: palette.fill,
                ['--cell-soft' as string]: palette.soft,
              }}
              title={`${rect.item.section}：${rect.item.count} 篇 (${rect.item.share}%)`}
              onMouseEnter={() => setHovered(rect.item)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(rect.item)}
              onBlur={() => setHovered(null)}
              onClick={() => onOpenSection(rect.item.section)}
            >
              <span className="atlas-treemap__inner">
                <span className="atlas-treemap__name">{rect.item.label}</span>
                <span className="atlas-treemap__num">
                  {rect.item.count}
                  {!isSmall && <small> · {rect.item.share}%</small>}
                </span>
                {!isSmall && rect.item.children.length > 0 && rect.h > 36 && (
                  <span className="atlas-treemap__subs">
                    {rect.item.children
                      .slice(0, 2)
                      .map((c) => `${c.label} ${c.count}`)
                      .join(' · ')}
                  </span>
                )}
              </span>
            </button>
          )
        })}

        {hovered && (
          <div className="atlas-treemap__popover" aria-hidden="true">
            <div className="atlas-treemap__popover-head">
              <strong>{hovered.section}</strong>
              <span>
                {hovered.count} 篇 · {hovered.share}%
              </span>
            </div>
            {hovered.children.length > 0 && (
              <div className="atlas-treemap__popover-subs">
                {hovered.children
                  .slice(0, 3)
                  .map((c) => `${c.label} (${c.count})`)
                  .join(' · ')}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/* ----------------------------------------------------- Segmented Donut */

export function PlatformDonutCard({
  t,
  platforms,
  totalCollected,
  digestionRate,
  activePlatform,
  onSelectPlatform,
}: {
  t: Translate
  platforms: VaultStats['byPlatform']
  totalCollected: number
  digestionRate: number
  activePlatform: string | null
  onSelectPlatform: (platform: string | null) => void
}) {
  const [hovered, setHovered] = React.useState<string | null>(null)
  const radius = 52
  const stroke = 14
  const circ = 2 * Math.PI * radius
  const gap = platforms.length > 1 ? 6 : 0

  let offset = 0
  const segments = platforms.map((entry, idx) => {
    const fraction = totalCollected > 0 ? entry.count / totalCollected : 0
    const rawLen = fraction * circ
    const len = Math.max(4, rawLen - gap)
    const seg = {
      entry,
      color: CHART_PALETTE[idx % CHART_PALETTE.length].fill,
      len,
      offset,
    }
    offset += rawLen
    return seg
  })

  const focusEntry =
    platforms.find((p) => p.platform === (hovered ?? activePlatform)) ?? null

  return (
    <section className="atlas-bento-card">
      <header className="atlas-bento-card__head">
        <div className="flex items-center gap-2">
          <RiPieChart2Line className="size-4 text-[var(--atlas-muted)]" aria-hidden />
          <h3 className="atlas-bento-card__title">{t('dashboard.platforms')}</h3>
        </div>
        {activePlatform ? (
          <button
            type="button"
            className="atlas-link-reset"
            onClick={() => onSelectPlatform(null)}
          >
            {activePlatform} ✕
          </button>
        ) : (
          <span className="atlas-bento-card__caption">{platforms.length} 个来源平台</span>
        )}
      </header>

      <div className="atlas-donut-layout">
        <div className="atlas-donut-svg-wrap">
          <svg viewBox="0 0 140 140" className="atlas-donut-svg" role="img" aria-label={t('dashboard.platforms')}>
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="var(--atlas-track)"
              strokeWidth={stroke}
            />
            {segments.map((seg) => {
              const isSelected = activePlatform === seg.entry.platform
              const isHover = hovered === seg.entry.platform
              const dimmed = Boolean(activePlatform && !isSelected)
              return (
                <circle
                  key={seg.entry.platform}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={isHover || isSelected ? stroke + 3 : stroke}
                  strokeDasharray={`${seg.len} ${circ - seg.len}`}
                  strokeDashoffset={-seg.offset}
                  strokeLinecap="round"
                  transform="rotate(-90 70 70)"
                  className="atlas-donut-arc"
                  style={{ opacity: dimmed ? 0.32 : 1 }}
                  onMouseEnter={() => setHovered(seg.entry.platform)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() =>
                    onSelectPlatform(isSelected ? null : seg.entry.platform)
                  }
                />
              )
            })}
          </svg>
          <div className="atlas-donut-center">
            <strong className="atlas-donut-center__val">
              {focusEntry ? `${focusEntry.share}%` : totalCollected}
            </strong>
            <span className="atlas-donut-center__sub">
              {focusEntry ? `${focusEntry.count} 篇` : `转化 ${digestionRate}%`}
            </span>
          </div>
        </div>

        <ul className="atlas-donut-legend">
          {segments.map((seg) => {
            const isSelected = activePlatform === seg.entry.platform
            return (
              <li key={seg.entry.platform}>
                <button
                  type="button"
                  className={`atlas-donut-legend__row${isSelected ? ' is-active' : ''}`}
                  onMouseEnter={() => setHovered(seg.entry.platform)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() =>
                    onSelectPlatform(isSelected ? null : seg.entry.platform)
                  }
                >
                  <i style={{ background: seg.color }} aria-hidden="true" />
                  <span className="atlas-donut-legend__name" title={seg.entry.platform}>
                    {seg.entry.platform}
                  </span>
                  <span className="atlas-donut-legend__val">
                    {seg.entry.count}
                    <small> · {seg.entry.share}%</small>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------- Authors & 12W Heatmap Card */

export function AuthorsAndHeatmapCard({
  t,
  authors,
  heatmap,
  activeAuthor,
  onSelectAuthor,
}: {
  t: Translate
  authors: VaultStats['byAuthor']
  heatmap?: VaultActivityHeatmap
  activeAuthor: string | null
  onSelectAuthor: (author: string | null) => void
}) {
  const [mode, setMode] = React.useState<'authors' | 'heatmap'>(() => {
    try {
      const saved = window.localStorage.getItem('dsh-llm-wiki:right-chart')
      if (saved === 'authors' || saved === 'heatmap') return saved
    } catch {
      // 忽略存储限制
    }
    return 'authors'
  })
  const [hoverDay, setHoverDay] = React.useState<{ date: string; count: number } | null>(null)
  const [hoverAuthor, setHoverAuthor] = React.useState<VaultStats['byAuthor'][number] | null>(null)
  const maxCount = Math.max(1, ...authors.map((a) => a.count))

  const switchMode = (next: 'authors' | 'heatmap') => {
    setMode(next)
    try {
      window.localStorage.setItem('dsh-llm-wiki:right-chart', next)
    } catch {
      // 忽略存储限制
    }
  }

  return (
    <section className="atlas-bento-card">
      <header className="atlas-bento-card__head">
        <div className="flex items-center gap-2">
          {mode === 'authors' ? (
            <RiUserStarLine className="size-4 text-[var(--atlas-muted)]" aria-hidden />
          ) : (
            <RiCalendarCheckLine className="size-4 text-[var(--atlas-muted)]" aria-hidden />
          )}
          <h3 className="atlas-bento-card__title">
            {mode === 'authors' ? t('dashboard.authors') : t('dashboard.heatmap')}
          </h3>
        </div>
        <ButtonGroup size="small" aria-label="切换视图">
          <ButtonGroupItem
            size="small"
            selected={mode === 'authors'}
            onClick={() => switchMode('authors')}
          >
            {t('dashboard.authors')}
          </ButtonGroupItem>
          <ButtonGroupItem
            size="small"
            selected={mode === 'heatmap'}
            onClick={() => switchMode('heatmap')}
          >
            {t('dashboard.heatmap')}
          </ButtonGroupItem>
        </ButtonGroup>
      </header>

      {mode === 'authors' ? (
        <div key="authors" className="atlas-crossfade">
          <div className="atlas-author-legend">
            <span>
              {hoverAuthor
                ? `${hoverAuthor.author} · ${hoverAuthor.count} 篇（沉淀率 ${hoverAuthor.digestRate}%）`
                : '底条 = 收录量 · 绿条 = 已消化'}
            </span>
            <span className="atlas-author-legend__dots" aria-hidden="true">
              <i className="is-total" />
              <i className="is-digested" />
            </span>
          </div>
          <ul className="atlas-author-list">
            {authors.slice(0, 5).map((entry, idx) => {
              const isSelected = activeAuthor === entry.author
              const totalPct = Math.max(12, Math.round((entry.count / maxCount) * 100))
              const digestedPct =
                entry.count > 0 ? Math.round(((entry.digested ?? 0) / entry.count) * 100) : 0
              return (
                <li key={entry.author}>
                  <button
                    type="button"
                    className={`atlas-author-row${isSelected ? ' is-active' : ''}`}
                    aria-pressed={isSelected}
                    onMouseEnter={() => setHoverAuthor(entry)}
                    onMouseLeave={() => setHoverAuthor(null)}
                    onClick={() => onSelectAuthor(isSelected ? null : entry.author)}
                  >
                    <span className="atlas-author-row__rank">{idx + 1}</span>
                    <div className="min-w-0 flex-1">
                      <div className="atlas-author-row__top">
                        <span className="atlas-author-row__name" title={entry.author}>
                          {entry.author}
                        </span>
                        {entry.platform && (
                          <span className="atlas-author-row__plat">{entry.platform}</span>
                        )}
                      </div>
                      <div className="atlas-author-bar" aria-hidden="true">
                        <span className="atlas-author-bar__total" style={{ width: `${totalPct}%` }}>
                          <i style={{ width: `${digestedPct}%` }} />
                        </span>
                      </div>
                    </div>
                    <Counter color={isSelected ? 'primary' : 'neutral'}>{entry.count}</Counter>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : heatmap ? (
        <div key="heatmap" className="atlas-heatmap-wrap atlas-crossfade">
          <div className="atlas-heatmap-meta">
            <span>
              {hoverDay
                ? `${hoverDay.date} · ${hoverDay.count} 篇变动`
                : `近 12 周活跃 ${heatmap.activeDays} 天 · 共 ${heatmap.totalInWindow} 篇`}
            </span>
            <span className="atlas-heatmap-legend" aria-hidden="true">
              少
              <i data-tier="0" />
              <i data-tier="1" />
              <i data-tier="2" />
              <i data-tier="3" />
              <i data-tier="4" />
              多
            </span>
          </div>
          <div className="atlas-heatmap-grid">
            <div className="atlas-heatmap-weekdays" aria-hidden="true">
              <span>一</span>
              <span />
              <span>三</span>
              <span />
              <span>五</span>
              <span />
              <span>日</span>
            </div>
            <div className="atlas-heatmap-cols">
              {heatmap.weeks.map((week, wIdx) => (
                <div key={wIdx} className="atlas-heatmap-col">
                  {week.map((day) => (
                    <span
                      key={day.date}
                      className={`atlas-heatmap-cell${day.future ? ' is-future' : ''}`}
                      data-tier={day.tier}
                      title={`${day.date}：${day.count} 篇`}
                      onMouseEnter={() => setHoverDay({ date: day.date, count: day.count })}
                      onMouseLeave={() => setHoverDay(null)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
