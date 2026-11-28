import React from 'react'
import {
  RiArrowLeftSLine,
  RiArrowRightLine,
  RiArrowRightSLine,
  RiExternalLinkLine,
  RiLinksLine,
  RiRadarLine,
  RiSparklingLine,
} from '@remixicon/react'

import { Button } from './components/base/buttons/button'
import { ButtonGroup, ButtonGroupItem } from './components/base/buttons/button-group'
import { Chip } from './components/base/badges/chip'
import { ScrollFade, useScrollFade } from './components/foundations/scroll-fade/scroll-fade'

import type { RadarData, RadarItem, ResourceState } from './api'

const CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'tip', label: '实战教程' },
  { id: 'paper', label: '实证论文' },
  { id: 'opinion', label: '深度观点' },
] as const

type CategoryId = (typeof CATEGORIES)[number]['id']

function inferCategory(item: RadarItem): 'tip' | 'paper' | 'opinion' {
  if (item.knowledgeCategory === 'tip' || item.knowledgeCategory === 'paper' || item.knowledgeCategory === 'opinion') {
    return item.knowledgeCategory
  }
  if (item.articleType === '实证研究' || item.category === '实证研究') return 'paper'
  if (item.articleType === '深度观点') return 'opinion'
  return 'tip'
}

function categoryLabel(cat: 'tip' | 'paper' | 'opinion') {
  if (cat === 'paper') return '实证论文'
  if (cat === 'opinion') return '深度观点'
  return '实战教程'
}

/** 复刻上一版 shawn. 顶部/底部柔和微缩渐隐动效（静止时 100% 锐利，仅 GPU transform + opacity）。 */
function useShawnPreviewDynamics(scrollRef: React.RefObject<HTMLDivElement | null>, resetKey: string) {
  const rafRef = React.useRef<number | null>(null)

  const apply = React.useCallback(() => {
    rafRef.current = null
    const container = scrollRef.current
    if (!container) return
    const blocks = container.querySelectorAll<HTMLElement>('[data-shawn-block]')
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduced || container.scrollTop <= 2) {
      blocks.forEach((b) => {
        b.style.transform = ''
        b.style.opacity = ''
      })
      return
    }

    const cRect = container.getBoundingClientRect()
    const topBand = 40
    const bottomBand = 34

    blocks.forEach((b) => {
      const r = b.getBoundingClientRect()
      const relTop = r.top - cRect.top
      const relBottom = cRect.bottom - r.bottom
      let scale = 1
      let opacity = 1
      if (relTop < topBand) {
        const p = Math.min(1, Math.max(0, (topBand - relTop) / (topBand + 24)))
        scale = 1 - p * 0.05
        opacity = 1 - p * 0.7
      } else if (relBottom < bottomBand) {
        const p = Math.min(1, Math.max(0, (bottomBand - relBottom) / (bottomBand + 24)))
        opacity = 1 - p * 0.45
      }
      b.style.transform = `scale(${scale.toFixed(3)})`
      b.style.opacity = opacity.toFixed(3)
    })
  }, [scrollRef])

  const schedule = React.useCallback(() => {
    if (rafRef.current !== null) return
    rafRef.current = window.requestAnimationFrame(apply)
  }, [apply])

  React.useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTop = 0
    schedule()
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [resetKey, schedule, scrollRef])

  return schedule
}

/**
 * 方案 A · 每日干货主舞台（严格控高，零拥挤）：
 * - 顶栏：自然日日期切换 + 知识分类过滤（实战教程 / 实证论文 / 深度观点）
 * - 左 32%：极简中文标题目录（一眼扫完当日列表，想看哪篇点哪篇，告别盲翻）
 * - 右 68%：回归 shawn. 质感单卡预览（大号中文标题 + AI 导读 + 联动微标 + 底部仅留「阅读全文与决策 →」与「↗ AIHOT」）
 */
export function HomeRadarGrid({
  state,
  onDate,
  onRead,
  onOpenDoc,
}: {
  state: ResourceState<RadarData>
  onDate: (date: string) => void
  onRead: (item: RadarItem, date: string) => void
  onOpenDoc?: (relPath: string) => void
}) {
  const [category, setCategory] = React.useState<CategoryId>('all')
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const previewScrollRef = React.useRef<HTMLDivElement | null>(null)
  const fade = useScrollFade(24)

  const data = state.status === 'ready' ? state.data : null
  const dates = data?.dates ?? []
  const items = React.useMemo(() => {
    if (!data) return []
    return data.items.filter((i) => category === 'all' || inferCategory(i) === category)
  }, [data, category])

  const activeItem = React.useMemo(() => {
    if (!items.length) return null
    return items.find((i) => i.id === selectedId) ?? items[0]
  }, [items, selectedId])

  const activeIndex = activeItem ? items.findIndex((i) => i.id === activeItem.id) : -1
  const scheduleShawn = useShawnPreviewDynamics(previewScrollRef, `${data?.date ?? ''}:${activeItem?.id ?? ''}`)

  React.useEffect(() => {
    fade.reset()
  }, [activeItem?.id, data?.date])

  if (state.status !== 'ready' || !data) {
    return (
      <div className="atlas-radar-empty">
        <span className="atlas-radar-empty__icon">
          <RiRadarLine className="size-5" aria-hidden />
        </span>
        <strong className="atlas-radar-empty__title">
          {state.status === 'loading' ? '正在读取当日日报…' : '日报暂不可用'}
        </strong>
        <p className="atlas-radar-empty__hint">
          {state.status === 'loading' ? '正在同步今日 AI 知识精选' : '请重启宿主客户端或稍后点击右上角刷新重试。'}
        </p>
      </div>
    )
  }

  const at = dates.findIndex((d) => d.date === data.date)
  const guideText = activeItem?.aiGuide || activeItem?.summary || ''
  const reasonText = activeItem?.recommendReason || activeItem?.coreProblem || ''
  const showReason = Boolean(reasonText && reasonText.trim() !== guideText.trim())
  const linkedDocs = (activeItem?.relations ?? []).filter((r) => r.relPath)

  return (
    <div className="atlas-radar-desk">
      {/* 顶控制行：左日期切换 + 右分类胶囊 */}
      <div className="atlas-radar-desk__bar">
        <div className="atlas-radar-date">
          <button
            type="button"
            className="atlas-radar-date__btn"
            aria-label="前一天"
            disabled={at < 0 || at + 1 >= dates.length}
            onClick={() => onDate(dates[at + 1].date)}
          >
            <RiArrowLeftSLine className="size-4" aria-hidden />
          </button>
          <select
            className="atlas-radar-date__select"
            aria-label="选择日报日期"
            value={data.date}
            onChange={(e) => onDate(e.target.value)}
          >
            {dates.map((d) => (
              <option key={d.date} value={d.date}>
                {d.date}
                {d.pending > 0 ? ` · ${d.pending} 篇` : ''}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="atlas-radar-date__btn"
            aria-label="后一天"
            disabled={at <= 0}
            onClick={() => onDate(dates[at - 1].date)}
          >
            <RiArrowRightSLine className="size-4" aria-hidden />
          </button>
        </div>

        <ButtonGroup size="small" aria-label="按知识类型筛选">
          {CATEGORIES.map((opt) => (
            <ButtonGroupItem
              key={opt.id}
              size="small"
              selected={category === opt.id}
              onClick={() => setCategory(opt.id)}
            >
              {opt.label}
            </ButtonGroupItem>
          ))}
        </ButtonGroup>
      </div>

      {/* 主体双栏：左 32% 极简标题目录 + 右 68% shawn. 质感单卡 */}
      {activeItem ? (
        <div className="atlas-radar-split">
          <nav className="atlas-radar-split__list" aria-label="当日干货目录">
            {items.map((item) => {
              const isSelected = item.id === activeItem.id
              const cat = inferCategory(item)
              const processed = item.status !== 'pending'
              const hasWikiLink = Boolean(item.relations?.some((r) => r.relPath))
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`atlas-radar-toc-item${isSelected ? ' is-selected' : ''}${processed ? ' is-processed' : ''}`}
                  aria-current={isSelected ? 'true' : undefined}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span className="atlas-radar-toc-item__title">{item.title}</span>
                  <span className="atlas-radar-toc-item__meta">
                    <span>{categoryLabel(cat)}</span>
                    <span>·</span>
                    <span className="truncate">{item.author || item.platform}</span>
                    {hasWikiLink && <i className="atlas-radar-toc-item__dot" title="可联动已有 Wiki" aria-hidden="true" />}
                  </span>
                </button>
              )
            })}
          </nav>

          <div className="atlas-radar-split__stage">
            <div className="atlas-feed-stage__meta">
              <Chip variant="caption" color="orange" className="gap-1">
                <RiRadarLine className="size-3.5 shrink-0" aria-hidden />
                {categoryLabel(inferCategory(activeItem))}
              </Chip>
              <span className="atlas-feed-stage__submeta">
                {activeItem.platform} · {activeItem.author}
                {activeItem.aiScore ? ` · AI ${activeItem.aiScore}` : ''}
              </span>
              <span className="atlas-feed-stage__counter">
                {activeIndex + 1} / {items.length}
              </span>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden">
              <div
                ref={previewScrollRef}
                className="atlas-feed-scroller is-radar-preview"
                onScroll={(e) => {
                  fade.onScroll(e)
                  scheduleShawn()
                }}
              >
                <div key={activeItem.id} className="atlas-radar-preview-content is-slide-next">
                  <h3 data-shawn-block className="atlas-feed-item-title is-editorial">
                    {activeItem.title}
                  </h3>

                  {guideText && (
                    <p data-shawn-block className="atlas-radar-preview-guide">
                      {guideText}
                    </p>
                  )}

                  {showReason && (
                    <div data-shawn-block className="atlas-problem-callout">
                      <span className="atlas-problem-callout__label">
                        <RiSparklingLine className="size-3.5 shrink-0" aria-hidden />
                        推荐看点
                      </span>
                      <p className="atlas-problem-callout__text">{reasonText}</p>
                    </div>
                  )}

                  {linkedDocs.length > 0 && (
                    <div data-shawn-block className="atlas-feed-tags">
                      {linkedDocs.slice(0, 3).map((rel) => (
                        <button
                          key={rel.relPath}
                          type="button"
                          className="atlas-inline-chip is-link"
                          onClick={() => rel.relPath && onOpenDoc?.(rel.relPath)}
                        >
                          <RiLinksLine className="size-3" aria-hidden />
                          {rel.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <ScrollFade progress={fade.progress} surfaceClassName="from-[var(--atlas-paper-bg)]" />
            </div>

            {/* 速览底栏：克制无决策按钮，只留进入正文精读与外部直达 */}
            <div className="atlas-feed-dock">
              <div className="atlas-feed-dock__pill">
                {activeItem.aihotUrl && (
                  <a
                    className="atlas-dock-btn"
                    href={activeItem.aihotUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="在 AIHOT 原站查看"
                  >
                    <RiExternalLinkLine className="size-3.5" aria-hidden />
                    AIHOT 原站
                  </a>
                )}
                <a
                  className="atlas-dock-btn"
                  href={activeItem.url}
                  target="_blank"
                  rel="noreferrer"
                  title={activeItem.url}
                >
                  <RiExternalLinkLine className="size-3.5" aria-hidden />
                  打开原文
                </a>
              </div>

              <div className="atlas-feed-dock__right">
                <Button
                  size="small"
                  variant="primary"
                  trailingIcon={RiArrowRightLine}
                  onClick={() => onRead(activeItem, data.date)}
                >
                  阅读全文与决策
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="atlas-radar-empty">
          <strong className="atlas-radar-empty__title">{data.date} 暂无该分类干货</strong>
          <p className="atlas-radar-empty__hint">
            可以切换其它知识分类、回翻前一天日报，或点击右上角刷新按钮同步当日最新精选。
          </p>
        </div>
      )}
    </div>
  )
}
