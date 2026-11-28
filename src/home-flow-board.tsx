import React from 'react'
import {
  RiArrowDownSLine,
  RiArrowGoBackLine,
  RiArrowRightUpLine,
  RiBookOpenLine,
  RiCheckDoubleLine,
  RiExternalLinkLine,
  RiLayoutColumnLine,
  RiLayoutGridLine,
  RiLinksLine,
  RiListCheck2,
  RiSparklingLine,
  RiTimeLine,
} from '@remixicon/react'

import { Button } from './components/base/buttons/button'
import { ButtonGroup, ButtonGroupItem } from './components/base/buttons/button-group'
import { Chip, type ChipColor } from './components/base/badges/chip'
import { Counter } from './components/base/badges/counter'
import { StatusDot } from './components/base/badges/status-dot'

type StatusDotColor = 'green' | 'yellow' | 'indigo'

import type { DigestStatus, MemoryTier, VaultDigestItem } from './api'
import { formatReadingDuration, getMemoryDisplay } from './memory-meta'
import type { Translate } from './types'

export type FlowViewMode = 'board' | 'grid' | 'list'

const MEMORY_FILTERS: Array<{ id: 'all' | MemoryTier; labelKey: string }> = [
  { id: 'all', labelKey: 'memory.all' },
  { id: 'anchored', labelKey: 'memory.anchored' },
  { id: 'fresh', labelKey: 'memory.fresh' },
  { id: 'fading', labelKey: 'memory.fading' },
  { id: 'unread', labelKey: 'memory.unread' },
]

const COLUMNS: Array<{
  id: DigestStatus
  labelKey: string
  dotColor: StatusDotColor
  chipColor: ChipColor
  nextStatus: DigestStatus
  nextLabel: string
}> = [
  {
    id: 'ingested',
    labelKey: 'digest.ingested',
    dotColor: 'yellow',
    chipColor: 'orange',
    nextStatus: 'linked',
    nextLabel: '→ 标为已关联',
  },
  {
    id: 'linked',
    labelKey: 'digest.linked',
    dotColor: 'indigo',
    chipColor: 'blue',
    nextStatus: 'practiced',
    nextLabel: '→ 标为已实战',
  },
  {
    id: 'practiced',
    labelKey: 'digest.practiced',
    dotColor: 'green',
    chipColor: 'lime',
    nextStatus: 'ingested',
    nextLabel: '重回待消化',
  },
]

/** 平台属于元信息标签而非警示状态，统一收口为沉静暖石中性胶囊，彻底告别五彩标签噪音 */
function platformChipColor(_platform: string | null): ChipColor {
  return 'soft'
}

/**
 * 复刻 Flo "Agent inbox" 风格卡片 + 原位手风琴展开（Inline Accordion）：
 * 点击卡片在原位丝滑纵向展开摘要要点、关联 Wiki 双链与快捷流转操作，不粗暴跳走。
 */
function FlowCard({
  t,
  item,
  expanded,
  pending,
  compact,
  onToggle,
  onOpenDoc,
  onAsk,
  onChangeStatus,
}: {
  t: Translate
  item: VaultDigestItem
  expanded: boolean
  pending: boolean
  compact?: boolean
  onToggle: () => void
  onOpenDoc: (relPath: string) => void
  onAsk: (item: VaultDigestItem) => void
  onChangeStatus: (item: VaultDigestItem, next: DigestStatus) => void
}) {
  const colMeta = COLUMNS.find((c) => c.id === item.digestStatus) ?? COLUMNS[0]

  return (
    <article
      className={`atlas-flow-card${expanded ? ' is-expanded' : ''}${compact ? ' is-compact' : ''}`}
      data-status={item.digestStatus}
    >
      <div
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        className="atlas-flow-card__trigger"
        onClick={onToggle}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onToggle()
          }
        }}
      >
        <div className="atlas-flow-card__top">
          <div className="flex min-w-0 items-center gap-1.5">
            <StatusDot color={colMeta.dotColor} />
            <Chip variant="caption" color={platformChipColor(item.platform)}>
              {item.platform ?? t('vault.unlabeled')}
            </Chip>
            {item.author && (
              <span className="atlas-flow-card__author" title={item.author}>
                {item.author}
              </span>
            )}
          </div>
          <span className="atlas-flow-card__chevron" aria-hidden="true">
            <RiArrowDownSLine className="size-4" />
          </span>
        </div>

        <h4 className="atlas-flow-card__title">{item.title}</h4>

        {!expanded && item.excerpt && (
          <p className="atlas-flow-card__excerpt">{item.excerpt}</p>
        )}

        <div className="atlas-flow-card__foot">
          <span className="atlas-flow-card__meta">
            <RiTimeLine className="size-3" aria-hidden />
            {item.date ?? '—'}
            {item.memory && item.memory.totalActiveSec >= 20
              ? ` · 已读 ${formatReadingDuration(item.memory.totalActiveSec)}`
              : item.readingMinutes
                ? ` · 约 ${item.readingMinutes}m`
                : ''}
          </span>
          <span className="atlas-flow-card__meta">
            {item.wikiTargets.length > 0 && (
              <span className="atlas-flow-card__links-count">
                <RiLinksLine className="size-3" aria-hidden />
                {item.wikiTargets.length}
              </span>
            )}
            <span className="atlas-memory-pill" data-tier={item.memory?.tier ?? 'unread'}>
              <i style={{ background: getMemoryDisplay(item.memory?.tier).dotColor }} aria-hidden="true" />
              {getMemoryDisplay(item.memory?.tier).shortLabel}
            </span>
          </span>
        </div>
      </div>

      {/* 原位手风琴展开层（CSS grid-template-rows 0fr → 1fr 丝滑过渡） */}
      <div className="atlas-flow-card__accordion" aria-hidden={!expanded}>
        <div className="atlas-flow-card__accordion-inner">
          <div className="atlas-flow-card__expanded-body">
            {item.bullets && item.bullets.length > 0 ? (
              <ul className="atlas-flow-card__bullets">
                {item.bullets.slice(0, 3).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            ) : item.excerpt ? (
              <p className="atlas-flow-card__full-excerpt">{item.excerpt}</p>
            ) : null}

            {(item.wikiTargets.length > 0 || (item.tags && item.tags.length > 0)) && (
              <div className="atlas-flow-card__chips">
                {item.wikiTargets.map((target) => (
                  <button
                    key={target}
                    type="button"
                    className="atlas-inline-chip is-link"
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenDoc(target)
                    }}
                  >
                    <RiLinksLine className="size-3" aria-hidden />
                    {target.split('/').pop()?.replace(/\.md$/, '')}
                  </button>
                ))}
                {(item.tags ?? []).slice(0, 3).map((tag) => (
                  <Chip key={tag} variant="caption" color="soft">
                    #{tag}
                  </Chip>
                ))}
              </div>
            )}

            <div className="atlas-flow-card__actions">
              <Button
                size="xs"
                variant="primary"
                leadingIcon={RiBookOpenLine}
                onClick={() => onOpenDoc(item.relPath)}
              >
                {t('dashboard.read')}
              </Button>
              <Button
                size="xs"
                variant="secondary"
                leadingIcon={RiSparklingLine}
                onClick={() => onAsk(item)}
              >
                {t('dashboard.quiz')}
              </Button>
              {item.digestStatus !== 'practiced' && (
                <Button
                  size="xs"
                  variant="secondary"
                  leadingIcon={RiCheckDoubleLine}
                  disabled={pending}
                  onClick={() => onChangeStatus(item, colMeta.nextStatus)}
                >
                  {colMeta.nextLabel}
                </Button>
              )}

              <div className="atlas-flow-card__trailing">
                {/* 回退操作物理拉开并降权，避免与常用正向动作误触 */}
                {item.digestStatus === 'practiced' && (
                  <button
                    type="button"
                    className="atlas-flow-card__demote"
                    disabled={pending}
                    title="退回待消化"
                    onClick={() => onChangeStatus(item, 'ingested')}
                  >
                    <RiArrowGoBackLine className="size-3" aria-hidden />
                    退回
                  </button>
                )}
                {item.sourceUrl && (
                  <a
                    className="atlas-flow-card__ext"
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    title={item.sourceUrl}
                  >
                    <RiExternalLinkLine className="size-3.5" aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function HomeFlowBoard({
  t,
  items,
  viewMode,
  onViewModeChange,
  memoryFilter,
  onMemoryFilterChange,
  activePlatform,
  activeAuthor,
  onClearFilters,
  pendingPath,
  error,
  onOpenDoc,
  onAsk,
  onChangeStatus,
}: {
  t: Translate
  items: VaultDigestItem[]
  viewMode: FlowViewMode
  onViewModeChange: (next: FlowViewMode) => void
  memoryFilter: 'all' | MemoryTier
  onMemoryFilterChange: (next: 'all' | MemoryTier) => void
  activePlatform: string | null
  activeAuthor: string | null
  onClearFilters: () => void
  pendingPath: string | null
  error: string
  onOpenDoc: (relPath: string) => void
  onAsk: (item: VaultDigestItem) => void
  onChangeStatus: (item: VaultDigestItem, next: DigestStatus) => void
}) {
  const [expandedPath, setExpandedPath] = React.useState<string | null>(null)
  const hasFilters = Boolean(activePlatform || activeAuthor || memoryFilter !== 'all')

  const toggleCard = (relPath: string) =>
    setExpandedPath((cur) => (cur === relPath ? null : relPath))

  return (
    <section className="atlas-flow-section">
      <header className="atlas-flow-section__head">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="atlas-bento-card__title">{t('dashboard.flow')}</h3>
          <Counter>{items.length}</Counter>

          {viewMode !== 'board' && (
            <ButtonGroup size="small" aria-label={t('home.stripMemory')}>
              {MEMORY_FILTERS.map((opt) => (
                <ButtonGroupItem
                  key={opt.id}
                  size="small"
                  selected={memoryFilter === opt.id}
                  onClick={() => onMemoryFilterChange(opt.id)}
                >
                  {t(opt.labelKey)}
                </ButtonGroupItem>
              ))}
            </ButtonGroup>
          )}

          {activePlatform && (
            <Chip variant="caption" color="orange">
              平台：{activePlatform}
            </Chip>
          )}
          {activeAuthor && (
            <Chip variant="caption" color="orange">
              作者：{activeAuthor}
            </Chip>
          )}
          {hasFilters && (
            <button type="button" className="atlas-link-reset" onClick={onClearFilters}>
              {t('dashboard.clearFilters')} ✕
            </button>
          )}
        </div>

        <ButtonGroup size="small" aria-label="切换视图">
          <ButtonGroupItem
            size="small"
            leadingIcon={RiLayoutColumnLine}
            selected={viewMode === 'board'}
            onClick={() => onViewModeChange('board')}
          >
            {t('dashboard.viewBoard')}
          </ButtonGroupItem>
          <ButtonGroupItem
            size="small"
            leadingIcon={RiLayoutGridLine}
            selected={viewMode === 'grid'}
            onClick={() => onViewModeChange('grid')}
          >
            {t('dashboard.viewGrid')}
          </ButtonGroupItem>
          <ButtonGroupItem
            size="small"
            leadingIcon={RiListCheck2}
            selected={viewMode === 'list'}
            onClick={() => onViewModeChange('list')}
          >
            {t('dashboard.viewList')}
          </ButtonGroupItem>
        </ButtonGroup>
      </header>

      {error && (
        <p className="dsh-llm-wiki__ask-error" role="alert">
          {error}
        </p>
      )}

      {viewMode === 'board' ? (
        <div className="atlas-kanban-grid">
          {COLUMNS.map((col) => {
            const colItems = items.filter((item) => item.digestStatus === col.id)
            return (
              <div key={col.id} className="atlas-kanban-col">
                <div className="atlas-kanban-col__head">
                  <div className="flex items-center gap-2">
                    <StatusDot color={col.dotColor} />
                    <span className="atlas-kanban-col__label">{t(col.labelKey)}</span>
                  </div>
                  <Counter>{colItems.length}</Counter>
                </div>

                {colItems.length > 0 ? (
                  <div className="atlas-kanban-col__cards">
                    {colItems.map((item) => (
                      <FlowCard
                        key={item.relPath}
                        t={t}
                        item={item}
                        expanded={expandedPath === item.relPath}
                        pending={pendingPath === item.relPath}
                        onToggle={() => toggleCard(item.relPath)}
                        onOpenDoc={onOpenDoc}
                        onAsk={onAsk}
                        onChangeStatus={onChangeStatus}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="atlas-kanban-col__empty">{t('state.empty')}</div>
                )}
              </div>
            )
          })}
        </div>
      ) : viewMode === 'grid' ? (
        items.length > 0 ? (
          <div className="atlas-cards-grid">
            {items.map((item) => (
              <FlowCard
                key={item.relPath}
                t={t}
                item={item}
                expanded={expandedPath === item.relPath}
                pending={pendingPath === item.relPath}
                onToggle={() => toggleCard(item.relPath)}
                onOpenDoc={onOpenDoc}
                onAsk={onAsk}
                onChangeStatus={onChangeStatus}
              />
            ))}
          </div>
        ) : (
          <div className="atlas-kanban-col__empty">{t('state.empty')}</div>
        )
      ) : items.length > 0 ? (
        <div className="atlas-list-stack">
          {items.map((item) => {
            const colMeta = COLUMNS.find((c) => c.id === item.digestStatus) ?? COLUMNS[0]
            const expanded = expandedPath === item.relPath
            return (
              <div key={item.relPath} className={`atlas-list-row${expanded ? ' is-expanded' : ''}`}>
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={expanded}
                  className="atlas-list-row__bar"
                  onClick={() => toggleCard(item.relPath)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      toggleCard(item.relPath)
                    }
                  }}
                >
                  <StatusDot color={colMeta.dotColor} />
                  <span className="atlas-list-row__title">{item.title}</span>
                  <Chip variant="caption" color={platformChipColor(item.platform)}>
                    {item.platform ?? t('vault.unlabeled')}
                  </Chip>
                  <span className="atlas-list-row__author">{item.author ?? '—'}</span>
                  <span className="atlas-list-row__date">{item.date ?? '—'}</span>
                  <button
                    type="button"
                    className="atlas-list-row__open"
                    title={t('dashboard.read')}
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenDoc(item.relPath)
                    }}
                  >
                    <RiArrowRightUpLine className="size-4" aria-hidden />
                  </button>
                </div>
                <div className="atlas-flow-card__accordion" aria-hidden={!expanded}>
                  <div className="atlas-flow-card__accordion-inner">
                    <div className="atlas-list-row__detail">
                      {item.excerpt && <p className="atlas-flow-card__full-excerpt">{item.excerpt}</p>}
                      <div className="atlas-flow-card__actions">
                        <Button size="xs" variant="primary" leadingIcon={RiBookOpenLine} onClick={() => onOpenDoc(item.relPath)}>
                          {t('dashboard.read')}
                        </Button>
                        <Button size="xs" variant="secondary" leadingIcon={RiSparklingLine} onClick={() => onAsk(item)}>
                          {t('dashboard.quiz')}
                        </Button>
                        {item.digestStatus !== 'practiced' ? (
                          <Button
                            size="xs"
                            variant="secondary"
                            leadingIcon={RiCheckDoubleLine}
                            disabled={pendingPath === item.relPath}
                            onClick={() => onChangeStatus(item, colMeta.nextStatus)}
                          >
                            {colMeta.nextLabel}
                          </Button>
                        ) : (
                          <button
                            type="button"
                            className="atlas-flow-card__demote"
                            disabled={pendingPath === item.relPath}
                            onClick={() => onChangeStatus(item, 'ingested')}
                          >
                            <RiArrowGoBackLine className="size-3" aria-hidden />
                            退回待消化
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="atlas-kanban-col__empty">{t('state.empty')}</div>
      )}
    </section>
  )
}
