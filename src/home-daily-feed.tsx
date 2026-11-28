import React from 'react'
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiBookOpenLine,
  RiCheckDoubleLine,
  RiCompass3Line,
  RiExternalLinkLine,
  RiLightbulbFlashLine,
  RiLinksLine,
  RiRadarLine,
  RiRefreshLine,
  RiSettings3Line,
  RiShuffleLine,
  RiSparklingLine,
  RiTimeLine,
} from '@remixicon/react'

import { Button } from './components/base/buttons/button'
import { ButtonGroup, ButtonGroupItem } from './components/base/buttons/button-group'
import { IconButton } from './components/base/buttons/icon-button'
import { Chip, type ChipColor } from './components/base/badges/chip'
import { Counter } from './components/base/badges/counter'
import { ScrollFade, useScrollFade } from './components/foundations/scroll-fade/scroll-fade'

import {
  ApiError,
  postRadarPatrol,
  postVaultDigest,
  type DigestStatus,
  type RadarData,
  type RadarItem,
  type ResourceState,
  type VaultFeed,
  type VaultFeedItem,
} from './api'
import type { AskRequest } from './ask-panel'
import { HomeRadarPanel } from './home-radar-panel'
import { HomeRadarGrid } from './home-radar-grid'
import { describeMemoryFootprint, getMemoryDisplay } from './memory-meta'
import type { AtlasToastItem } from './toast'
import type { Translate } from './types'

export type HeroStreamMode = 'radar' | 'fading' | 'unread'

const CHANNELS: Array<{ id: HeroStreamMode; labelKey: string }> = [
  { id: 'radar', labelKey: 'feed.channelRadar' },
  { id: 'fading', labelKey: 'feed.channelFading' },
  { id: 'unread', labelKey: 'feed.channelUnread' },
]

function hookColorOf(kind: VaultFeedItem['kind']): ChipColor {
  if (kind === 'fading' || kind === 'link') return 'orange'
  return 'soft'
}

function kindIconOf(kind: VaultFeedItem['kind']) {
  if (kind === 'fading') return RiTimeLine
  if (kind === 'link') return RiLinksLine
  if (kind === 'unread' || kind === 'stale') return RiBookOpenLine
  return RiLightbulbFlashLine
}

function useShawnScrollDynamics(scrollRef: React.RefObject<HTMLDivElement | null>, resetKey: string) {
  const rafRef = React.useRef<number | null>(null)

  const measureAndApply = React.useCallback(() => {
    rafRef.current = null
    const container = scrollRef.current
    if (!container) return
    const blocks = container.querySelectorAll<HTMLElement>('[data-shawn-block]')
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduced || container.scrollTop <= 2) {
      blocks.forEach((block) => {
        block.style.transform = ''
        block.style.opacity = ''
      })
      return
    }

    const cRect = container.getBoundingClientRect()
    const topBand = 44
    const bottomBand = 38

    blocks.forEach((block) => {
      const rect = block.getBoundingClientRect()
      const relTop = rect.top - cRect.top
      const relBottom = cRect.bottom - rect.bottom

      let scale = 1
      let opacity = 1

      if (relTop < topBand) {
        const progress = Math.min(1, Math.max(0, (topBand - relTop) / (topBand + 24)))
        scale = 1 - progress * 0.055
        opacity = 1 - progress * 0.72
      } else if (relBottom < bottomBand) {
        const progress = Math.min(1, Math.max(0, (bottomBand - relBottom) / (bottomBand + 24)))
        opacity = 1 - progress * 0.45
      }

      block.style.transform = `scale(${scale.toFixed(3)})`
      block.style.opacity = opacity.toFixed(3)
    })
  }, [scrollRef])

  const schedule = React.useCallback(() => {
    if (rafRef.current !== null) return
    rafRef.current = window.requestAnimationFrame(measureAndApply)
  }, [measureAndApply])

  React.useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    container.scrollTop = 0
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

export function HomeDailyFeed({
  t,
  mode,
  onModeChange,
  feedState,
  radarState,
  busy,
  onShuffle,
  onRefreshRadar,
  onRadarDate,
  onReadRadar,
  onOpenDoc,
  onAsk,
  onChanged,
  onToast,
}: {
  t: Translate
  mode: HeroStreamMode
  onModeChange: (next: HeroStreamMode) => void
  feedState: ResourceState<VaultFeed>
  radarState: ResourceState<RadarData>
  busy: boolean
  onShuffle: () => void
  onRefreshRadar: () => void
  onRadarDate: (date: string) => void
  onReadRadar: (item: RadarItem, date: string) => void
  onOpenDoc: (relPath: string) => void
  onAsk: (request: AskRequest) => void
  onChanged: () => void
  onToast: (toast: Omit<AtlasToastItem, 'id'>) => void
}) {
  const [index, setIndex] = React.useState(0)
  const [dir, setDir] = React.useState<'next' | 'prev'>('next')
  const [actionBusy, setActionBusy] = React.useState(false)
  const [managingSources, setManagingSources] = React.useState(false)
  const [patrolling, setPatrolling] = React.useState(false)

  const handlePatrolNow = React.useCallback(async () => {
    if (patrolling) return
    setPatrolling(true)
    try {
      const res = await postRadarPatrol()
      onRefreshRadar()
      const s = res.summary
      const msg = s.addedCount > 0
        ? `巡检完成：精选 ${s.addedCount} 篇干货，滤除 ${s.filteredCount} 条噪音`
        : s.filteredCount > 0
          ? `巡检完成：暂无新高信噪比干货（已滤除 ${s.filteredCount} 条噪音）`
          : `巡检完成：监控的 ${s.sourcesChecked} 个信源暂无更新`
      onToast({ tone: s.addedCount > 0 ? 'success' : 'info', message: msg })
    } catch (cause) {
      onToast({
        tone: 'warn',
        message: cause instanceof ApiError ? cause.message : String(cause),
      })
    } finally {
      setPatrolling(false)
    }
  }, [patrolling, onRefreshRadar, onToast])

  const scrollerRef = React.useRef<HTMLDivElement | null>(null)
  const fade = useScrollFade(26)

  const items = feedState.status === 'ready' ? feedState.data.items : []
  const safeIndex = items.length ? index % items.length : 0
  const current = items[safeIndex] ?? null
  const radarPending = radarState.status === 'ready' ? radarState.data.counts.pending : 0

  const scheduleShawn = useShawnScrollDynamics(scrollerRef, `${mode}:${current?.id ?? ''}`)

  React.useEffect(() => {
    setIndex(0)
    setDir('next')
    if (mode !== 'radar') setManagingSources(false)
    fade.reset()
  }, [mode, feedState.status === 'ready' ? feedState.data.seed : 0])

  const stepCard = React.useCallback(
    (delta: number) => {
      if (!items.length) return
      setDir(delta >= 0 ? 'next' : 'prev')
      setIndex((cur) => (cur + delta + items.length) % items.length)
      fade.reset()
    },
    [items.length, fade],
  )

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (mode === 'radar') return
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      stepCard(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      stepCard(-1)
    }
  }

  async function advanceDocStatus(item: VaultFeedItem) {
    if (!item.relPath || !item.digestStatus) return
    const prevStatus = item.digestStatus
    const nextStatus: DigestStatus = prevStatus === 'ingested' ? 'linked' : 'practiced'
    setActionBusy(true)
    try {
      await postVaultDigest(item.relPath, nextStatus)
      onChanged()
      const targetPath = item.relPath
      onToast({
        tone: 'success',
        message: nextStatus === 'linked' ? '已标为「已关联」' : '已标为「已实战」',
        actionLabel: '撤销',
        onAction: () => {
          postVaultDigest(targetPath, prevStatus)
            .then(() => {
              onChanged()
              onToast({ tone: 'info', message: '已撤销状态变更' })
            })
            .catch(() => {})
        },
      })
    } catch (cause) {
      onToast({
        tone: 'warn',
        message: cause instanceof ApiError ? cause.message : String(cause),
      })
    } finally {
      setActionBusy(false)
    }
  }

  function askCurrent(item: VaultFeedItem) {
    if (!item.relPath) return
    onAsk({
      mode: 'ask',
      text: item.title,
      fieldText: '',
      cardId: item.relPath,
      field: '',
      card: item.title,
      question: '',
      context: item.excerpt,
      sourceType: 'vault-doc',
      docPath: item.relPath,
      initialAsk: t('dashboard.quizPrompt'),
    })
  }

  const KindIcon = current ? kindIconOf(current.kind) : RiSparklingLine
  const memDisplay = current?.memory ? getMemoryDisplay(current.memory.tier) : null

  return (
    <section
      className="atlas-feed-card"
      tabIndex={0}
      aria-label={t('feed.title')}
      aria-busy={busy}
      onKeyDown={handleKeyDown}
    >
      <header className="atlas-feed-card__head">
        <div className="atlas-feed-card__brand">
          <span className="atlas-feed-card__icon-wrap">
            {mode === 'radar' ? (
              <RiRadarLine className="size-4" aria-hidden />
            ) : (
              <RiCompass3Line className="size-4" aria-hidden />
            )}
          </span>
          <h2 className="atlas-feed-card__title">
            {mode === 'radar' ? t('radar.title') : t('feed.title')}
          </h2>
          {mode === 'radar' && radarPending > 0 && <Counter color="primary">{radarPending}</Counter>}
        </div>

        <div className="atlas-feed-card__controls">
          <ButtonGroup size="small" aria-label={t('feed.title')}>
            {CHANNELS.map((option) => (
              <ButtonGroupItem
                key={option.id}
                size="small"
                selected={mode === option.id}
                onClick={() => onModeChange(option.id)}
              >
                {t(option.labelKey)}
                {option.id === 'radar' && radarPending > 0 && mode !== 'radar' ? ` · ${radarPending}` : ''}
              </ButtonGroupItem>
            ))}
          </ButtonGroup>

          {mode === 'radar' ? (
            <>
              <IconButton
                size="small"
                icon={RiRefreshLine}
                aria-label={t('radar.patrolNow')}
                title={patrolling ? t('radar.patrolling') : t('radar.patrolNow')}
                className={patrolling ? 'atlas-spin-btn is-spinning' : 'atlas-spin-btn'}
                disabled={patrolling}
                onClick={handlePatrolNow}
              />
              <IconButton
                size="small"
                icon={RiSettings3Line}
                aria-label={managingSources ? t('radar.backToQueue') : t('radar.manageSources')}
                title={managingSources ? t('radar.backToQueue') : t('radar.manageSources')}
                onClick={() => setManagingSources((v) => !v)}
              />
            </>
          ) : (
            <IconButton
              size="small"
              icon={RiShuffleLine}
              aria-label={t('feed.shuffle')}
              title={t('feed.shuffle')}
              onClick={onShuffle}
            />
          )}
        </div>
      </header>

      {mode === 'radar' ? (
        managingSources ? (
          <HomeRadarPanel
            t={t}
            radarState={radarState}
            onRefreshRadar={onRefreshRadar}
            onOpenDoc={onOpenDoc}
            onVaultChanged={onChanged}
            onToast={onToast}
            managingSources={managingSources}
            onToggleManage={setManagingSources}
            patrolling={patrolling}
            onPatrolNow={handlePatrolNow}
          />
        ) : (
          <HomeRadarGrid state={radarState} onDate={onRadarDate} onRead={onReadRadar} onOpenDoc={onOpenDoc} />
        )
      ) : current ? (
        <div className="atlas-feed-stage-wrap">
          <div className="atlas-feed-stage">
            <div className="atlas-feed-stage__meta">
              <Chip variant="caption" color={hookColorOf(current.kind)} className="gap-1">
                <KindIcon className="size-3.5 shrink-0" aria-hidden />
                {current.hookLabel}
              </Chip>
              {memDisplay && current.memory && current.memory.tier !== 'unread' && (
                <Chip variant="caption" color={memDisplay.chipColor}>
                  {memDisplay.label}
                </Chip>
              )}
              <span className="atlas-feed-stage__submeta">
                {current.subtitle}
                {current.readingMinutes ? ` · ${current.readingMinutes}m` : ''}
              </span>
              <span className="atlas-feed-stage__counter">
                {safeIndex + 1} / {items.length}
              </span>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden">
              <div
                ref={scrollerRef}
                className="atlas-feed-scroller"
                onScroll={(event) => {
                  fade.onScroll(event)
                  scheduleShawn()
                }}
              >
                <div
                  key={current.id}
                  className={`atlas-editorial-split ${dir === 'next' ? 'is-slide-next' : 'is-slide-prev'}`}
                >
                  <div className="atlas-editorial-main">
                    <h3 data-shawn-block className="atlas-feed-item-title is-editorial">
                      {current.title}
                    </h3>

                    {current.quote && (
                      <blockquote data-shawn-block className="atlas-feed-quote">
                        “{current.quote}”
                      </blockquote>
                    )}

                    {current.bullets.length > 0 ? (
                      <ul className="atlas-feed-bullets is-editorial">
                        {current.bullets.map((line, i) => (
                          <li key={i} data-shawn-block>
                            <span className="atlas-feed-bullet-idx">{String(i + 1).padStart(2, '0')}</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      current.excerpt && (
                        <p data-shawn-block className="atlas-feed-para">
                          {current.excerpt}
                        </p>
                      )
                    )}
                  </div>

                  <aside className="atlas-editorial-aside">
                    <div className="atlas-radar-relations is-sidebar">
                      <div className="atlas-radar-relations__head">
                        <RiSparklingLine className="size-3.5" aria-hidden />
                        <span>记忆状态与关联双链</span>
                      </div>
                      {current.memory && (
                        <p className="atlas-radar-relation-reason">
                          {describeMemoryFootprint(current.memory)}
                        </p>
                      )}
                      {current.wikiTargets.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {current.wikiTargets.slice(0, 4).map((target) => (
                            <button
                              key={target}
                              type="button"
                              className="atlas-inline-chip is-link"
                              onClick={() => onOpenDoc(target)}
                            >
                              <RiLinksLine className="size-3" aria-hidden />
                              {target.split('/').pop()?.replace(/\.md$/, '')}
                            </button>
                          ))}
                        </div>
                      )}
                      {current.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {current.tags.slice(0, 6).map((tag) => (
                            <Chip key={tag} variant="caption" color="soft">
                              #{tag}
                            </Chip>
                          ))}
                        </div>
                      )}
                      {!current.memory && current.wikiTargets.length === 0 && current.tags.length === 0 && (
                        <p className="atlas-radar-relation-reason">
                          点击下方「去精读」沉浸阅读超过 1 分钟，系统将自动为它建立艾宾浩斯记忆曲线。
                        </p>
                      )}
                    </div>
                  </aside>
                </div>
              </div>

              <ScrollFade progress={fade.progress} surfaceClassName="from-[var(--atlas-paper-bg)]" />
            </div>

            <div className="atlas-feed-dock">
              <div className="atlas-feed-dock__pill">
                <button
                  type="button"
                  className="atlas-dock-icon"
                  aria-label={t('feed.prev')}
                  title={`${t('feed.prev')} (←)`}
                  onClick={() => stepCard(-1)}
                >
                  <RiArrowLeftSLine className="size-4" aria-hidden />
                </button>

                {current.relPath && (
                  <button
                    type="button"
                    className="atlas-dock-btn"
                    onClick={() => onOpenDoc(current.relPath!)}
                  >
                    <RiBookOpenLine className="size-3.5" aria-hidden />
                    {t('dashboard.read')}
                  </button>
                )}

                <button
                  type="button"
                  className="atlas-dock-btn"
                  onClick={() => askCurrent(current)}
                >
                  <RiSparklingLine className="size-3.5" aria-hidden />
                  {t('dashboard.quiz')}
                </button>

                {current.sourceUrl && (
                  <a
                    className="atlas-dock-icon"
                    href={current.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    title={t('vault.source')}
                    aria-label={t('vault.source')}
                  >
                    <RiExternalLinkLine className="size-3.5" aria-hidden />
                  </a>
                )}
              </div>

              <div className="atlas-feed-dock__right">
                {current.relPath && current.digestStatus && current.digestStatus !== 'practiced' && (
                  <Button
                    size="small"
                    variant="secondary"
                    leadingIcon={RiCheckDoubleLine}
                    disabled={actionBusy}
                    onClick={() => advanceDocStatus(current)}
                  >
                    {current.digestStatus === 'ingested' ? t('feed.markLinked') : t('feed.markPracticed')}
                  </Button>
                )}

                <Button
                  size="small"
                  variant="primary"
                  trailingIcon={RiArrowRightSLine}
                  onClick={() => stepCard(1)}
                >
                  {t('feed.next')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="atlas-feed-empty">{t('feed.empty')}</div>
      )}
    </section>
  )
}
