import React from 'react'
import {
  RiArrowLeftLine,
  RiBookmarkFill,
  RiBookmarkLine,
  RiCloseLine,
  RiPriceTag3Line,
  RiSearchLine,
} from '@remixicon/react'

import { StatusDot } from './components/base/badges/status-dot'
import type { AtlasToastItem } from './toast'

import {
  ApiError,
  postVaultDigest,
  type DigestStatus,
  type DocMemoryState,
  type VaultMeta,
  type VaultTreeSection,
} from './api'
import type { AskRequest } from './ask-panel'
import { PaneDivider, PaneHandle } from './divider'
import { describeMemoryFootprint } from './memory-meta'
import { DIVIDER, usePaneLayout } from './resizable'
import { EmptyState, ErrorState, LoadingState } from './states'
import { useReadingTracker } from './use-reading-tracker'
import { useDebounced, useVaultDoc, useVaultList, useVaultTree } from './use-vault'
import type { Translate } from './types'
import { VaultDocDetail } from './vault-doc-detail'

const PAGE_SIZE = 25

type StatusFilter = 'all' | DigestStatus | 'none'

const STATUS_FILTERS: Array<{ id: StatusFilter; labelKey: string }> = [
  { id: 'all', labelKey: 'digest.filterAll' },
  { id: 'ingested', labelKey: 'digest.ingested' },
  { id: 'linked', labelKey: 'digest.linked' },
  { id: 'practiced', labelKey: 'digest.practiced' },
  { id: 'none', labelKey: 'vault.unlabeled' },
]

function statusOf(item: VaultMeta): DigestStatus {
  return item.digestStatus ?? 'ingested'
}

function effectiveStatus(item: VaultMeta): StatusFilter {
  return item.digestStatus ?? 'none'
}

function platformsOf(items: VaultMeta[]): Array<{ id: string; count: number }> {
  const map = new Map<string, number>()
  for (const item of items) {
    const key = item.platform ?? ''
    if (!key) continue
    map.set(key, (map.get(key) ?? 0) + 1)
  }
  return [...map.entries()].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count)
}

export function VaultTab({
  t,
  isTabActive = true,
  telemetryDocs,
  refreshNonce,
  externalQuery,
  activeTag,
  onClearTag,
  onBackHome,
  askRequest,
  onCloseAsk,
  onApplyAsk,
  onAsk,
  onDigestChanged,
  onToast,
  openRelPath,
  onOpenConsumed,
  openSectionDir,
  onOpenSectionConsumed,
}: {
  t: Translate
  isTabActive?: boolean
  telemetryDocs?: Record<string, DocMemoryState>
  refreshNonce: number
  externalQuery: string
  activeTag?: string | null
  onClearTag?: () => void
  onBackHome?: () => void
  askRequest: AskRequest | null
  onCloseAsk: () => void
  onApplyAsk: (text: string) => void
  onAsk: (request: AskRequest) => void
  onDigestChanged: () => void
  onToast?: (toast: Omit<AtlasToastItem, 'id'>) => void
  openRelPath: string | null
  onOpenConsumed: () => void
  openSectionDir?: string | null
  onOpenSectionConsumed?: () => void
}) {
  const tree = useVaultTree(refreshNonce)
  const [section, setSection] = React.useState('all')
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({})
  const [query, setQuery] = React.useState('')
  const [platform, setPlatform] = React.useState('all')
  const [status, setStatus] = React.useState<StatusFilter>('all')
  const [page, setPage] = React.useState(0)
  const [selected, setSelected] = React.useState<string | null>(null)
  const [digestBusy, setDigestBusy] = React.useState(false)
  const [digestError, setDigestError] = React.useState('')

  const debouncedQuery = useDebounced(query, 220)
  const listing = useVaultList({ section, platform: 'all', status: 'all', q: debouncedQuery }, refreshNonce)
  const doc = useVaultDoc(selected, refreshNonce)

  React.useEffect(() => {
    if (!externalQuery) return
    setSection('all')
    setQuery(externalQuery)
    setStatus('all')
    setPlatform('all')
    setPage(0)
  }, [externalQuery])

  React.useEffect(() => {
    if (!openSectionDir) return
    setSection(openSectionDir)
    setSelected(null)
    if (openSectionDir !== 'all') {
      setExpanded((current) => ({ ...current, [openSectionDir]: true }))
    }
    setPlatform('all')
    setStatus('all')
    onOpenSectionConsumed?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openSectionDir])

  React.useEffect(() => {
    if (!openRelPath) return
    setSelected(openRelPath)
    const parts = openRelPath.split('/')
    if (parts.length > 1) {
      const dir = parts.slice(0, 2).join('/')
      setSection(parts[0])
      setExpanded((current) => ({ ...current, [parts[0]]: true, [dir]: true }))
    } else {
      setSection('all')
    }
    setQuery('')
    setPlatform('all')
    setStatus('all')
    onOpenConsumed()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openRelPath])

  React.useEffect(() => {
    setPage(0)
  }, [section, query, platform, status])

  const allItems = listing.state.status === 'ready' ? listing.state.data.items : []
  const facets = React.useMemo(() => platformsOf(allItems), [allItems])

  const items = React.useMemo(
    () =>
      allItems.filter(
        (item) =>
          (platform === 'all' || (item.platform ?? '') === platform) &&
          (status === 'all' || effectiveStatus(item) === status),
      ),
    [allItems, platform, status],
  )

  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount - 1)
  const slice = items.slice(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE)

  const activeRel = selected ?? (!listing.busy && !openRelPath ? items[0]?.relPath ?? null : null)
  React.useEffect(() => {
    if (!openRelPath && activeRel && activeRel !== selected) setSelected(activeRel)
  }, [activeRel, selected, openRelPath])

  const currentDoc = doc.state.status === 'ready' ? doc.state.data : null

  const containerRef = React.useRef<HTMLElement | null>(null)
  const detailScrollRef = React.useRef<HTMLDivElement | null>(null)
  const panes = usePaneLayout(containerRef)
  const [localMemory, setLocalMemory] = React.useState<Record<string, DocMemoryState>>({})

  const handleReadingRecorded = React.useCallback(
    (relPath: string, nextState: DocMemoryState) => {
      setLocalMemory((prev) => ({ ...prev, [relPath]: nextState }))
      onDigestChanged()
    },
    [onDigestChanged],
  )

  useReadingTracker({
    relPath: currentDoc ? currentDoc.relPath : null,
    active: isTabActive && Boolean(currentDoc),
    scrollRef: detailScrollRef,
    onRecorded: handleReadingRecorded,
  })

  const memoryFor = (relPath: string): DocMemoryState | null =>
    localMemory[relPath] ?? telemetryDocs?.[relPath] ?? null

  const columns = `${panes.railWidth}px ${DIVIDER}px ${panes.middleWidth}px ${DIVIDER}px minmax(0, 1fr)`

  function openSection(dir: string) {
    setSection(dir)
    setSelected(null)
  }

  function openDoc(relPath: string) {
    setSelected(relPath)
  }

  async function changeDigest(relPath: string, next: DigestStatus) {
    const prev = currentDoc?.meta.digestStatus ?? 'ingested'
    if (prev === next) return
    setDigestBusy(true)
    setDigestError('')
    try {
      await postVaultDigest(relPath, next)
      doc.reload()
      listing.reload()
      onDigestChanged()
      const label = next === 'linked' ? '已关联' : next === 'practiced' ? '已实战' : '待消化'
      onToast?.({
        tone: 'success',
        message: `消化状态已更新为「${label}」`,
        actionLabel: '撤销',
        onAction: () => {
          postVaultDigest(relPath, prev)
            .then(() => {
              doc.reload()
              listing.reload()
              onDigestChanged()
              onToast?.({ tone: 'info', message: '已撤销状态变更' })
            })
            .catch(() => {})
        },
      })
    } catch (cause) {
      setDigestError(cause instanceof ApiError ? cause.message : String(cause))
    } finally {
      setDigestBusy(false)
    }
  }

  function renderSection(node: VaultTreeSection, depth: number) {
    const isActive = section === node.dir
    const isOpen = Boolean(expanded[node.dir])
    const hasChildren = node.children.length > 0

    return (
      <li key={node.dir} className="dsh-llm-wiki__tree-node" data-depth={depth}>
        <div className="dsh-llm-wiki__tree-row">
          <button
            type="button"
            className={`dsh-llm-wiki__rail-item${isActive ? ' is-active' : ''}`}
            aria-pressed={isActive}
            title={node.dir}
            onClick={() => {
              openSection(node.dir)
              setExpanded((current) => ({ ...current, [node.dir]: true }))
            }}
          >
            <i className="dsh-llm-wiki__dot-cat" aria-hidden="true" />
            <span className="dsh-llm-wiki__tree-label">{node.label}</span>
            <span className="dsh-llm-wiki__row-count">{node.count}</span>
          </button>
          {hasChildren && (
            <button
              type="button"
              className="dsh-llm-wiki__tree-toggle"
              aria-expanded={isOpen}
              aria-label={node.label}
              onClick={() => setExpanded((current) => ({ ...current, [node.dir]: !isOpen }))}
            >
              {isOpen ? '▾' : '▸'}
            </button>
          )}
        </div>

        {hasChildren && isOpen && (
          <ul className="dsh-llm-wiki__tree-list">
            {node.children.map((child) => {
              const childActive = section === child.dir
              return (
                <li key={child.id}>
                  <button
                    type="button"
                    className={`dsh-llm-wiki__rail-item is-child${childActive ? ' is-active' : ''}`}
                    aria-pressed={childActive}
                    title={child.dir}
                    onClick={() => openSection(child.dir)}
                  >
                    <span className="dsh-llm-wiki__tree-label">{child.label}</span>
                    <span className="dsh-llm-wiki__row-count">{child.count}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </li>
    )
  }

  return (
    <section ref={containerRef} className="dsh-llm-wiki__panes" style={{ gridTemplateColumns: columns }}>
      {panes.layout.railCollapsed ? (
        <PaneHandle side="left" label={t('pane.expandRail')} onExpand={() => panes.toggle('rail')} />
      ) : (
        <aside className="dsh-llm-wiki__rail is-tree" aria-label={t('vault.sections')}>
          {tree.state.status === 'loading' && <LoadingState t={t} />}
          {tree.state.status === 'error' && (
            <ErrorState t={t} message={tree.state.message} hint={tree.state.hint} onRetry={tree.reload} />
          )}
          {tree.state.status === 'ready' && (
            <ul className="dsh-llm-wiki__tree">
              <li className="dsh-llm-wiki__tree-node" data-depth={0}>
                <button
                  type="button"
                  className={`dsh-llm-wiki__rail-item${section === 'all' ? ' is-active' : ''}`}
                  aria-pressed={section === 'all'}
                  onClick={() => openSection('all')}
                >
                  <i className="dsh-llm-wiki__dot-cat" style={{ ['--cat' as string]: '#e07b6c' }} aria-hidden="true" />
                  <span className="dsh-llm-wiki__tree-label">全部文档</span>
                  <span className="dsh-llm-wiki__row-count">{tree.state.data.docCount}</span>
                </button>
              </li>
              {tree.state.data.sections.map((node) => renderSection(node, 0))}
            </ul>
          )}
        </aside>
      )}

      <PaneDivider
        t={t}
        pane="rail"
        value={panes.railWidth}
        collapsed={panes.layout.railCollapsed}
        dragging={panes.dragging === 'rail'}
        onDrag={panes.startDrag}
        onReset={panes.reset}
        onToggle={panes.toggle}
        onAdjust={panes.apply}
      />

      <div className="dsh-llm-wiki__column is-list">
        {activeTag && (
          <div className="atlas-tag-banner">
            <span className="atlas-tag-banner__label">
              <RiPriceTag3Line className="size-3.5 text-[var(--atlas-accent)]" aria-hidden />
              <span>#{activeTag}</span>
            </span>
            <div className="atlas-tag-banner__actions">
              {onBackHome && (
                <button type="button" className="atlas-tag-banner__btn" onClick={onBackHome}>
                  <RiArrowLeftLine className="size-3" aria-hidden />
                  返回主页
                </button>
              )}
              {onClearTag && (
                <button
                  type="button"
                  className="atlas-tag-banner__clear"
                  aria-label="清除标签筛选"
                  onClick={onClearTag}
                >
                  <RiCloseLine className="size-3.5" aria-hidden />
                </button>
              )}
            </div>
          </div>
        )}

        <div className="dsh-llm-wiki__toolbar">
          <div className="atlas-list-search">
            <RiSearchLine className="atlas-list-search__icon size-3.5" aria-hidden />
            <input
              type="search"
              className="atlas-list-search__input"
              value={query}
              placeholder={t('vault.search')}
              aria-label={t('vault.search')}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          {listing.busy && <span className="dsh-llm-wiki__spinner" aria-hidden="true" />}
        </div>

        {facets.length > 0 && (
          <div className="atlas-filter-pills" role="group" aria-label={t('vault.filterPlatform')}>
            <button
              type="button"
              className={`atlas-filter-pill${platform === 'all' ? ' is-active' : ''}`}
              aria-pressed={platform === 'all'}
              onClick={() => setPlatform('all')}
            >
              {t('digest.filterAll')}
            </button>
            {facets.map((facet) => (
              <button
                key={facet.id}
                type="button"
                className={`atlas-filter-pill${platform === facet.id ? ' is-active' : ''}`}
                aria-pressed={platform === facet.id}
                onClick={() => setPlatform(facet.id)}
              >
                {facet.id}
                <span>{facet.count}</span>
              </button>
            ))}
          </div>
        )}

        {allItems.some((item) => Boolean(item.digestStatus)) && (
          <div className="atlas-filter-pills" role="group" aria-label={t('vault.filterStatus')}>
            {STATUS_FILTERS.map((option) => {
              const count =
                option.id === 'all'
                  ? allItems.length
                  : allItems.filter((item) => effectiveStatus(item) === option.id).length
              if (option.id !== 'all' && count === 0) return null
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`atlas-filter-pill${status === option.id ? ' is-active' : ''}`}
                  data-filter={option.id}
                  aria-pressed={status === option.id}
                  onClick={() => setStatus(option.id)}
                >
                  {t(option.labelKey)}
                  <span>{count}</span>
                </button>
              )
            })}
          </div>
        )}

        {listing.state.status === 'error' && (
          <ErrorState
            t={t}
            message={listing.state.message}
            hint={listing.state.hint}
            onRetry={listing.reload}
          />
        )}

        {listing.state.status !== 'error' &&
          (slice.length ? (
            <>
              <ul className="dsh-llm-wiki__cards" aria-label={section}>
                {slice.map((item) => {
                  const active = activeRel === item.relPath
                  const dStatus = item.digestStatus ? statusOf(item) : null
                  const mem = memoryFor(item.relPath)
                  return (
                    <li key={item.relPath}>
                      <button
                        type="button"
                        className={`dsh-llm-wiki__card-item has-meta${active ? ' is-selected' : ''}`}
                        aria-current={active ? 'true' : undefined}
                        title={mem && mem.tier !== 'unread' ? `${item.relPath} · ${describeMemoryFootprint(mem)}` : item.relPath}
                        onClick={() => setSelected(item.relPath)}
                      >
                        <span className="dsh-llm-wiki__card-text">
                          <span className="atlas-vault-card__top">
                            <span className="dsh-llm-wiki__card-title">{item.title}</span>
                            <span className="flex shrink-0 items-center gap-1">
                              {mem && mem.tier !== 'unread' && (
                                <span
                                  className="atlas-read-mark"
                                  data-tier={mem.tier}
                                  aria-label={describeMemoryFootprint(mem)}
                                >
                                  {mem.deepCount > 0 ? (
                                    <RiBookmarkFill className="size-3" aria-hidden />
                                  ) : (
                                    <RiBookmarkLine className="size-3" aria-hidden />
                                  )}
                                </span>
                              )}
                              {dStatus && (
                                <StatusDot
                                  color={dStatus === 'practiced' ? 'green' : dStatus === 'linked' ? 'indigo' : 'yellow'}
                                />
                              )}
                            </span>
                          </span>
                          {item.excerpt && <span className="atlas-vault-card__excerpt">{item.excerpt}</span>}
                          <span className="dsh-llm-wiki__card-sub">
                            {[item.platform, item.author, item.date].filter(Boolean).join(' · ') ||
                              (item.section === '_root' ? 'Root' : item.section.replace(/^\d+_/, ''))}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div className="dsh-llm-wiki__pager">
                <button
                  type="button"
                  className="dsh-llm-wiki__ghost"
                  aria-label={t('vault.prev')}
                  disabled={currentPage === 0}
                  onClick={() => setPage(currentPage - 1)}
                >
                  ←
                </button>
                <span className="dsh-llm-wiki__row-count" aria-live="polite">
                  {currentPage + 1} / {pageCount} · {items.length}
                </span>
                <button
                  type="button"
                  className="dsh-llm-wiki__ghost"
                  aria-label={t('vault.next')}
                  disabled={currentPage >= pageCount - 1}
                  onClick={() => setPage(currentPage + 1)}
                >
                  →
                </button>
              </div>
            </>
          ) : (
            <EmptyState label={t('state.empty')} />
          ))}
      </div>

      <PaneDivider
        t={t}
        pane="middle"
        value={panes.middleWidth}
        collapsed={false}
        dragging={panes.dragging === 'middle'}
        onDrag={panes.startDrag}
        onReset={panes.reset}
        onToggle={panes.toggle}
        onAdjust={panes.apply}
      />

      <div ref={detailScrollRef} className="dsh-llm-wiki__column is-detail">
        {digestError && <p className="dsh-llm-wiki__ask-error">{digestError}</p>}

        {doc.state.status === 'error' && (
          <ErrorState t={t} message={doc.state.message} hint={doc.state.hint} onRetry={doc.reload} />
        )}
        {doc.state.status === 'loading' && activeRel && <LoadingState t={t} />}
        {currentDoc && (
          <VaultDocDetail
            t={t}
            doc={currentDoc}
            memory={memoryFor(currentDoc.relPath)}
            status={currentDoc.meta.digestStatus ?? 'ingested'}
            statusBusy={digestBusy}
            onStatusChange={(next) => changeDigest(currentDoc.relPath, next)}
            onOpenDoc={openDoc}
            onAsk={onAsk}
            askRequest={askRequest}
            onCloseAsk={onCloseAsk}
            onApplyAsk={onApplyAsk}
          />
        )}
        {doc.state.status === 'ready' && !currentDoc && <EmptyState label={t('vault.pickDoc')} />}
      </div>
    </section>
  )
}
