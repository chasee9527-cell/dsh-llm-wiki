import React from 'react'
import {
  RiAddLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiBookmarkLine,
  RiCheckLine,
  RiCloseLine,
  RiDeleteBinLine,
  RiExternalLinkLine,
  RiFocus3Line,
  RiLinksLine,
  RiRadarLine,
  RiRefreshLine,
  RiSettings3Line,
  RiSparklingLine,
  RiTimeLine,
} from '@remixicon/react'

import { Button } from './components/base/buttons/button'
import { Chip, type ChipColor } from './components/base/badges/chip'
import { ScrollFade, useScrollFade } from './components/foundations/scroll-fade/scroll-fade'

import {
  ApiError,
  postRadarDecide,
  postRadarPatrol,
  putRadarSources,
  type RadarData,
  type RadarItem,
  type RadarRelation,
  type RadarSource,
  type ResourceState,
} from './api'
import type { AtlasToastItem } from './toast'
import type { Translate } from './types'

function relationMeta(t: Translate, rel: RadarRelation['relation']): { label: string; color: ChipColor } {
  if (rel === 'corroborates') return { label: t('radar.relCorroborates'), color: 'orange' }
  if (rel === 'contrasts') return { label: t('radar.relContrasts'), color: 'orange' }
  if (rel === 'extends') return { label: t('radar.relExtends'), color: 'soft' }
  return { label: t('radar.relNovel'), color: 'soft' }
}

function formatHour(hour: number, minute: number) {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
}

export function HomeRadarPanel({
  t,
  radarState,
  onRefreshRadar,
  onOpenDoc,
  onVaultChanged,
  onToast,
  managingSources,
  onToggleManage,
  patrolling,
  onPatrolNow,
}: {
  t: Translate
  radarState: ResourceState<RadarData>
  onRefreshRadar: () => void
  onOpenDoc: (relPath: string) => void
  onVaultChanged: () => void
  onToast: (toast: Omit<AtlasToastItem, 'id'>) => void
  managingSources: boolean
  onToggleManage: (next: boolean) => void
  patrolling: boolean
  onPatrolNow: () => void
}) {
  const [index, setIndex] = React.useState(0)
  const [decidingAction, setDecidingAction] = React.useState<'ingest' | 'later' | 'dismiss' | null>(null)
  const [savingSources, setSavingSources] = React.useState(false)

  const [newName, setNewName] = React.useState('')
  const [newPlatform, setNewPlatform] = React.useState('AIHOT 精选')
  const [newUrl, setNewUrl] = React.useState('')
  const fade = useScrollFade(24)

  const data = radarState.status === 'ready' ? radarState.data : null
  const items = data?.items ?? []
  const safeIndex = items.length ? index % items.length : 0
  const current: RadarItem | null = items[safeIndex] ?? null

  React.useEffect(() => {
    if (items.length > 0 && index >= items.length) {
      setIndex(0)
    }
  }, [items.length, index])

  async function handleDecide(item: RadarItem, action: 'ingest' | 'later' | 'dismiss') {
    if (decidingAction) return
    setDecidingAction(action)
    try {
      const res = await postRadarDecide(item.id, action)
      onRefreshRadar()
      if (action === 'ingest') {
        onVaultChanged()
        const detailHint = res.contentProvenance === 'extracted'
          ? '已提取网页正文并按 6 段式规范精编入库'
          : '已按 6 段式规范基于公开摘要入库（原站受限已标注）'
        onToast({
          tone: 'success',
          message: detailHint,
          actionLabel: res.relPath ? '去精读' : undefined,
          onAction: res.relPath ? () => onOpenDoc(res.relPath!) : undefined,
        })
      } else if (action === 'later') {
        onToast({ tone: 'info', message: '已移至「稍后审阅」' })
        setIndex((i) => i + 1)
      } else {
        onToast({ tone: 'info', message: '已忽略，后续巡检自动去重' })
      }
    } catch (cause) {
      onToast({
        tone: 'warn',
        message: cause instanceof ApiError ? cause.message : String(cause),
      })
    } finally {
      setDecidingAction(null)
    }
  }

  async function saveSourcesPatch(nextSources: RadarSource[], nextSchedule?: RadarData['schedule']) {
    setSavingSources(true)
    try {
      await putRadarSources({ sources: nextSources, schedule: nextSchedule })
      onRefreshRadar()
      onToast({ tone: 'success', message: '订阅源设置已保存' })
    } catch (cause) {
      onToast({
        tone: 'warn',
        message: cause instanceof ApiError ? cause.message : String(cause),
      })
    } finally {
      setSavingSources(false)
    }
  }

  function handleAddSource(event: React.FormEvent) {
    event.preventDefault()
    if (!data) return
    const url = newUrl.trim()
    if (!/^https?:\/\//i.test(url)) {
      onToast({ tone: 'warn', message: '请输入有效的 AIHOT / RSS / Atom 链接（以 http:// 或 https:// 开头）' })
      return
    }
    const name = newName.trim() || new URL(url).hostname
    const isAihot = /aihot\.news\/api\/v1\/agent/i.test(url)
    const added: RadarSource = {
      id: `custom-${Date.now().toString(36)}`,
      name,
      platform: newPlatform.trim() || (isAihot ? 'AIHOT 精选' : '博客'),
      author: name,
      url,
      kind: isAihot ? 'aihot' : url.includes('atom') ? 'atom' : 'rss',
      enabled: true,
      note: isAihot ? 'AIHOT 匿名只读干货流' : '自定义 RSS / Atom 订阅源',
    }
    setNewName('')
    setNewUrl('')
    void saveSourcesPatch([...data.sources, added])
  }

  if (radarState.status === 'loading') {
    return <div className="atlas-feed-empty">正在读取干货雷达…</div>
  }

  if (radarState.status === 'error' || !data) {
    return (
      <div className="atlas-radar-empty">
        <span className="atlas-radar-empty__icon">
          <RiRadarLine className="size-5" aria-hidden />
        </span>
        <strong className="atlas-radar-empty__title">干货雷达等待宿主重启生效</strong>
        <p className="atlas-radar-empty__hint">
          新注册的 <code>/api/llm-wiki/radar</code> 接口需要完全重启一次 DSH 客户端加载。重启前你可以先切换到「温故知新」或「精读初遇」。
        </p>
      </div>
    )
  }

  if (managingSources) {
    return (
      <div className="atlas-radar-sources">
        <div className="atlas-radar-sources__bar">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--atlas-muted)]">
            <RiTimeLine className="size-3.5" aria-hidden />
            <span>每晚自动巡检：</span>
            <select
              className="atlas-radar-select"
              value={data.schedule.hour}
              disabled={savingSources}
              onChange={(e) => {
                const hour = Number(e.target.value)
                void saveSourcesPatch(data.sources, { ...data.schedule, hour, minute: 0 })
              }}
            >
              {[19, 20, 21, 22, 23].map((h) => (
                <option key={h} value={h}>
                  {formatHour(h, 0)}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={data.schedule.enabled}
                disabled={savingSources}
                onChange={(e) =>
                  void saveSourcesPatch(data.sources, { ...data.schedule, enabled: e.target.checked })
                }
              />
              <span>开启</span>
            </label>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="xs"
              variant="secondary"
              leadingIcon={RiRefreshLine}
              disabled={patrolling}
              onClick={onPatrolNow}
            >
              {patrolling ? t('radar.patrolling') : t('radar.patrolNow')}
            </Button>
            <Button size="xs" variant="primary" onClick={() => onToggleManage(false)}>
              {t('radar.backToQueue')}
            </Button>
          </div>
        </div>

        <ul className="atlas-radar-source-list">
          {data.sources.map((src) => (
            <li key={src.id} className="atlas-radar-source-item">
              <label className="flex min-w-0 flex-1 items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={src.enabled}
                  disabled={savingSources}
                  onChange={(e) => {
                    const next = data.sources.map((s) =>
                      s.id === src.id ? { ...s, enabled: e.target.checked } : s,
                    )
                    void saveSourcesPatch(next)
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <strong className="truncate text-[13px] font-semibold text-[var(--atlas-ink)]">
                      {src.name}
                    </strong>
                    <Chip variant="caption" color={src.kind === 'aihot' ? 'orange' : 'soft'}>
                      {src.kind === 'aihot' ? 'AIHOT 干货源' : src.platform}
                    </Chip>
                  </div>
                  <span className="block truncate text-[11.5px] text-[var(--atlas-muted)]">
                    {src.note || src.url}
                  </span>
                </div>
              </label>
              <button
                type="button"
                className="atlas-radar-source-del"
                title="移除此订阅源"
                disabled={savingSources}
                onClick={() => void saveSourcesPatch(data.sources.filter((s) => s.id !== src.id))}
              >
                <RiDeleteBinLine className="size-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>

        <form className="atlas-radar-add-form" onSubmit={handleAddSource}>
          <input
            type="text"
            className="atlas-radar-input"
            placeholder="信源名称（如：AIHOT 搜索 / WeWe-RSS）"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <input
            type="url"
            className="atlas-radar-input is-url"
            placeholder="支持 aihot.news Agent API 或任意 RSS / Atom 链接"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
          />
          <Button size="xs" variant="primary" leadingIcon={RiAddLine} type="submit" disabled={savingSources}>
            添加
          </Button>
        </form>
      </div>
    )
  }

  if (!current) {
    return (
      <div className="atlas-radar-empty">
        <span className="atlas-radar-empty__icon">
          <RiRadarLine className="size-5" aria-hidden />
        </span>
        <strong className="atlas-radar-empty__title">{t('radar.emptyTitle')}</strong>
        <p className="atlas-radar-empty__hint">
          {t('radar.emptyHint')}
          {' · '}监控 {data.counts.sourcesEnabled} 个高信噪比源（已接入 AIHOT 精选干货流）
          {data.schedule.enabled ? ` · 每晚 ${formatHour(data.schedule.hour, data.schedule.minute)} 自动精编` : ''}
        </p>
        {data.lastPatrolSummary && (
          <p className="atlas-radar-empty__meta">
            上次巡检：滤除 {data.lastPatrolSummary.filteredCount} 条快讯噪音 · 检查 {data.lastPatrolSummary.sourcesChecked} 个信源
          </p>
        )}
        <div className="flex items-center gap-2 pt-2">
          <Button
            size="small"
            variant="primary"
            leadingIcon={RiRefreshLine}
            disabled={patrolling}
            onClick={onPatrolNow}
          >
            {patrolling ? t('radar.patrolling') : t('radar.patrolNow')}
          </Button>
          <Button
            size="small"
            variant="secondary"
            leadingIcon={RiSettings3Line}
            onClick={() => onToggleManage(true)}
          >
            {t('radar.manageSources')}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="atlas-feed-stage-wrap">

      <div className="atlas-feed-stage">
        <div className="atlas-feed-stage__meta">
          <Chip variant="caption" color="orange" className="gap-1">
            <RiRadarLine className="size-3.5 shrink-0" aria-hidden />
            {current.category}
          </Chip>
          {current.articleType && (
            <Chip variant="caption" color="soft">
              {current.articleType}
            </Chip>
          )}
          <span className="atlas-feed-stage__submeta">
            {current.platform} · {current.author}
            {current.readingMinutes ? ` · 约 ${current.readingMinutes}m 精读` : ''}
          </span>
          <span className="atlas-feed-stage__counter">
            {safeIndex + 1} / {items.length}
          </span>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <div className="atlas-feed-scroller" onScroll={fade.onScroll}>
            <div key={current.id} className="atlas-editorial-split is-slide-next">
              {/* 左侧主精读列：全中文标题 + 解决的真问题 + 3 条带机制/数据的干货 */}
              <div className="atlas-editorial-main">
                <h3 className="atlas-feed-item-title is-editorial">{current.title}</h3>

                {current.coreProblem && (
                  <div className="atlas-problem-callout">
                    <span className="atlas-problem-callout__label">
                      <RiFocus3Line className="size-3.5 shrink-0" aria-hidden />
                      解决的真问题
                    </span>
                    <p className="atlas-problem-callout__text">{current.coreProblem}</p>
                  </div>
                )}

                {current.takeaways.length > 0 ? (
                  <ul className="atlas-feed-bullets is-editorial">
                    {current.takeaways.slice(0, 3).map((line, i) => (
                      <li key={i}>
                        <span className="atlas-feed-bullet-idx">{String(i + 1).padStart(2, '0')}</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="atlas-feed-para">{current.summary}</p>
                )}
              </div>

              {/* 右侧知识联动列：跨知识库互证/碰撞 + 精编规范说明 */}
              <aside className="atlas-editorial-aside">
                <div className="atlas-radar-relations is-sidebar">
                  <div className="atlas-radar-relations__head">
                    <RiSparklingLine className="size-3.5" aria-hidden />
                    <span>{t('radar.relations')}</span>
                  </div>
                  <ul className="atlas-radar-relations__list">
                    {(current.relations ?? []).slice(0, 3).map((rel, i) => {
                      const rm = relationMeta(t, rel.relation)
                      return (
                        <li key={i} className="atlas-radar-relation-card">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Chip variant="caption" color={rm.color}>
                              {rm.label}
                            </Chip>
                            {rel.relPath ? (
                              <button
                                type="button"
                                className="atlas-inline-chip is-link"
                                onClick={() => onOpenDoc(rel.relPath!)}
                              >
                                <RiLinksLine className="size-3" aria-hidden />
                                {rel.title}
                              </button>
                            ) : (
                              <span className="text-[12px] font-medium text-[var(--atlas-ink)]">{rel.title}</span>
                            )}
                          </div>
                          <p className="atlas-radar-relation-reason">{rel.reason}</p>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div className="atlas-radar-spec-note">
                  <span>点「收入知识库」将自动抓取原文并按</span>
                  <strong> 6 段式精读规范 </strong>
                  <span>归档入库与更新看板。</span>
                </div>
              </aside>
            </div>
          </div>
          <ScrollFade progress={fade.progress} surfaceClassName="from-[var(--atlas-paper-bg)]" />
        </div>

        <div className="atlas-feed-dock">
          <div className="atlas-feed-dock__pill">
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  className="atlas-dock-icon"
                  aria-label={t('feed.prev')}
                  onClick={() => setIndex((cur) => (cur - 1 + items.length) % items.length)}
                >
                  <RiArrowLeftSLine className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  className="atlas-dock-icon"
                  aria-label={t('feed.next')}
                  onClick={() => setIndex((cur) => (cur + 1) % items.length)}
                >
                  <RiArrowRightSLine className="size-4" aria-hidden />
                </button>
              </>
            )}

            <button
              type="button"
              className="atlas-dock-btn"
              disabled={Boolean(decidingAction)}
              onClick={() => handleDecide(current, 'dismiss')}
            >
              <RiCloseLine className="size-3.5" aria-hidden />
              {t('radar.dismiss')}
            </button>

            <button
              type="button"
              className="atlas-dock-btn"
              disabled={Boolean(decidingAction)}
              onClick={() => handleDecide(current, 'later')}
            >
              <RiBookmarkLine className="size-3.5" aria-hidden />
              {t('radar.later')}
            </button>

            <a
              className="atlas-dock-btn"
              href={current.url}
              target="_blank"
              rel="noreferrer"
              title={current.url}
            >
              <RiExternalLinkLine className="size-3.5" aria-hidden />
              {t('vault.source')}
            </a>
          </div>

          <div className="atlas-feed-dock__right">
            <Button
              size="small"
              variant="primary"
              leadingIcon={RiCheckLine}
              disabled={Boolean(decidingAction)}
              onClick={() => handleDecide(current, 'ingest')}
            >
              {decidingAction === 'ingest' ? '抓原文精编中…' : t('radar.ingest')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
