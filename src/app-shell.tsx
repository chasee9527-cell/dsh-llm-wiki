import React from 'react'
import {
  RiBook2Line,
  RiCloseLine,
  RiCompass3Line,
  RiMoonLine,
  RiRefreshLine,
  RiSearchLine,
  RiSunLine,
} from '@remixicon/react'

import { IconButton } from './components/base/buttons/icon-button'
import { Kbd } from './components/base/kbd/kbd'

import { postVaultRefresh } from './api'
import { AskPanel, type AskRequest } from './ask-panel'
import { DashboardTab } from './dashboard-tab'
import { SelectionMenu } from './selection-menu'
import { EmptyState, ErrorState, LoadingState } from './states'
import { AtlasToast, type AtlasToastItem } from './toast'
import { useVaultStats } from './use-vault'
import { VaultTab } from './vault-tab'
import type { Translate } from './types'
import css from './styles.css'

const TABS = [
  { id: 'dashboard', labelKey: 'tab.dashboard', Icon: RiCompass3Line },
  { id: 'vault', labelKey: 'tab.vault', Icon: RiBook2Line },
] as const

type TabId = (typeof TABS)[number]['id']
type ThemePref = 'auto' | 'light' | 'dark'
const THEME_STORAGE_KEY = 'dsh-llm-wiki:theme'

function readStoredTheme(): ThemePref {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (raw === 'light' || raw === 'dark' || raw === 'auto') return raw
  } catch {
    // ignore storage errors
  }
  return 'auto'
}

function parseOpaqueLuminance(color: string): number | null {
  const match = color.match(/rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*(\d+(?:\.\d+)?))?\s*\)/)
  if (!match) return null
  const alpha = match[4] !== undefined ? Number(match[4]) : 1
  if (alpha < 0.1) return null
  return (0.299 * Number(match[1]) + 0.587 * Number(match[2]) + 0.114 * Number(match[3])) / 255
}

function useHostDarkMode(rootRef: React.RefObject<HTMLDivElement | null>): boolean {
  const [dark, setDark] = React.useState(false)

  React.useEffect(() => {
    const check = () => {
      const html = document.documentElement
      const body = document.body
      const attrTheme =
        html.getAttribute('data-theme') ||
        body?.getAttribute('data-theme') ||
        html.getAttribute('data-color-scheme') ||
        ''
      if (/dark/i.test(attrTheme) || html.classList.contains('dark') || body?.classList.contains('dark')) {
        setDark(true)
        return
      }
      if (/light/i.test(attrTheme)) {
        setDark(false)
        return
      }

      let node: HTMLElement | null = rootRef.current?.parentElement ?? body ?? html
      while (node) {
        const lum = parseOpaqueLuminance(window.getComputedStyle(node).backgroundColor)
        if (lum !== null) {
          setDark(lum < 0.45)
          return
        }
        node = node.parentElement
      }
      setDark(false)
    }

    check()
    const observer = new MutationObserver(check)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'data-color-scheme', 'style'],
    })
    if (document.body) {
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class', 'data-theme', 'style'],
      })
    }
    return () => observer.disconnect()
  }, [rootRef])

  return dark
}

export function AppShellPage(props: { t?: Translate; ask?: (prompt: string) => boolean }) {
  const t = props?.t ?? ((key: string) => key)
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const searchInputRef = React.useRef<HTMLInputElement | null>(null)
  const tabsWrapRef = React.useRef<HTMLElement | null>(null)
  const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({})

  const hostDark = useHostDarkMode(rootRef)
  const [themePref, setThemePref] = React.useState<ThemePref>(() =>
    typeof window !== 'undefined' ? readStoredTheme() : 'auto',
  )
  const isDark = themePref === 'auto' ? hostDark : themePref === 'dark'

  const toggleTheme = React.useCallback(() => {
    setThemePref((cur) => {
      const currentlyDark = cur === 'auto' ? hostDark : cur === 'dark'
      const next: ThemePref = currentlyDark ? 'light' : 'dark'
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next)
      } catch {
        // ignore storage errors
      }
      return next
    })
  }, [hostDark])

  const [tab, setTab] = React.useState<TabId>('dashboard')
  const [thumb, setThumb] = React.useState<{ left: number; width: number } | null>(null)
  const [search, setSearch] = React.useState('')
  const [externalQuery, setExternalQuery] = React.useState('')
  const [activeTag, setActiveTag] = React.useState<string | null>(null)
  const [openRelPath, setOpenRelPath] = React.useState<string | null>(null)
  const [openSectionDir, setOpenSectionDir] = React.useState<string | null>(null)
  const [nonce, setNonce] = React.useState(0)
  const [refreshing, setRefreshing] = React.useState(false)
  const [askRequest, setAskRequest] = React.useState<AskRequest | null>(null)
  const [toast, setToast] = React.useState<AtlasToastItem | null>(null)
  const toastIdRef = React.useRef(1)

  const showToast = React.useCallback((next: Omit<AtlasToastItem, 'id'>) => {
    toastIdRef.current += 1
    setToast({ ...next, id: toastIdRef.current })
  }, [])

  const stats = useVaultStats(nonce)

  React.useLayoutEffect(() => {
    const measure = () => {
      const btn = tabRefs.current[tab]
      if (!btn) return
      setThumb({ left: btn.offsetLeft, width: btn.offsetWidth })
    }
    measure()
    const wrap = tabsWrapRef.current
    if (!wrap || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [tab])

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
        searchInputRef.current?.select()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  React.useEffect(() => {
    if (!search.trim()) {
      setExternalQuery('')
      setActiveTag(null)
      return
    }
    const timer = window.setTimeout(() => {
      setExternalQuery(search.trim())
      setTab('vault')
    }, 300)
    return () => window.clearTimeout(timer)
  }, [search])

  const bump = React.useCallback(() => setNonce((value) => value + 1), [])

  const refresh = React.useCallback(async () => {
    setRefreshing(true)
    try {
      await postVaultRefresh()
      showToast({ tone: 'info', message: '知识库索引已同步刷新' })
    } catch {
      // let reload surface any real error
    } finally {
      bump()
      setRefreshing(false)
    }
  }, [bump, showToast])

  const jumpTo = React.useCallback((next: TabId) => {
    setTab(next)
    tabRefs.current[next]?.focus()
  }, [])

  function onTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const index = TABS.findIndex((entry) => entry.id === tab)
    let next: number

    if (event.key === 'ArrowRight') next = (index + 1) % TABS.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = TABS.length - 1
    else return

    event.preventDefault()
    const nextId = TABS[next].id
    setTab(nextId)
    tabRefs.current[nextId]?.focus()
  }

  return (
    <div ref={rootRef} className={`dsh-llm-wiki${isDark ? ' dark' : ''}`}>
      <style>{css}</style>

      <header className="dsh-llm-wiki__header">
        <nav
          ref={tabsWrapRef}
          className="dsh-llm-wiki__tabs"
          role="tablist"
          aria-label={t('panel.title')}
        >
          {thumb && (
            <span
              className="dsh-llm-wiki__tab-thumb"
              aria-hidden="true"
              style={{
                transform: `translateX(${thumb.left}px)`,
                width: `${thumb.width}px`,
              }}
            />
          )}
          {TABS.map(({ id, labelKey, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`dsh-llm-wiki-tab-${id}`}
              ref={(element) => {
                tabRefs.current[id] = element
              }}
              aria-selected={tab === id}
              aria-controls={`dsh-llm-wiki-panel-${id}`}
              tabIndex={tab === id ? 0 : -1}
              className={`dsh-llm-wiki__tab${tab === id ? ' is-active' : ''}`}
              onClick={() => setTab(id)}
              onKeyDown={onTabKeyDown}
            >
              <Icon className="size-3.5 shrink-0" aria-hidden />
              <span>{t(labelKey)}</span>
            </button>
          ))}
        </nav>

        <div className="dsh-llm-wiki__search-slot">
          <div className="atlas-header-search">
            <RiSearchLine className="atlas-header-search__icon size-3.5" aria-hidden />
            <input
              ref={searchInputRef}
              type="search"
              className="atlas-header-search__input"
              value={search}
              placeholder={t('vault.searchAll')}
              aria-label={t('vault.searchAll')}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search ? (
              <button
                type="button"
                className="atlas-header-search__clear"
                aria-label="清空搜索"
                onClick={() => {
                  setSearch('')
                  setExternalQuery('')
                  setActiveTag(null)
                  searchInputRef.current?.focus()
                }}
              >
                <RiCloseLine className="size-3.5" aria-hidden />
              </button>
            ) : (
              <span className="atlas-header-search__kbd" aria-hidden="true">
                <Kbd>⌘K</Kbd>
              </span>
            )}
          </div>
        </div>

        <div className="dsh-llm-wiki__actions">
          <IconButton
            size="small"
            icon={isDark ? RiSunLine : RiMoonLine}
            aria-label={isDark ? '切换日间模式' : '切换夜间模式'}
            title={isDark ? '切换日间模式' : '切换夜间模式'}
            className="atlas-theme-btn"
            onClick={toggleTheme}
          />
          <IconButton
            size="small"
            icon={RiRefreshLine}
            aria-label={t('state.refresh')}
            title={t('state.refresh')}
            className={refreshing ? 'atlas-spin-btn is-spinning' : 'atlas-spin-btn'}
            onClick={refresh}
            disabled={refreshing}
          />
        </div>
      </header>

      <div className="dsh-llm-wiki__viewport">
        <div
          id="dsh-llm-wiki-panel-dashboard"
          role="tabpanel"
          aria-labelledby="dsh-llm-wiki-tab-dashboard"
          className={`dsh-llm-wiki__body is-home${tab !== 'dashboard' ? ' is-hidden' : ''}`}
          hidden={tab !== 'dashboard'}
        >
          <DashboardTab
            t={t}
            state={stats.state}
            busy={stats.busy}
            refreshNonce={nonce}
            onRetry={stats.reload}
            onOpenDoc={(relPath) => {
              setOpenRelPath(relPath)
              setActiveTag(null)
              jumpTo('vault')
            }}
            onOpenSection={(dir) => {
              setOpenSectionDir(dir)
              setActiveTag(null)
              jumpTo('vault')
            }}
            onSearchTag={(tagQuery) => {
              setSearch(tagQuery)
              setExternalQuery(tagQuery)
              setActiveTag(tagQuery)
              setOpenSectionDir('all')
              jumpTo('vault')
            }}
            onAsk={(request) => setAskRequest(request)}
            onChanged={bump}
            onToast={showToast}
          />
        </div>

        <div
          id="dsh-llm-wiki-panel-vault"
          role="tabpanel"
          aria-labelledby="dsh-llm-wiki-tab-vault"
          className={`dsh-llm-wiki__body${tab !== 'vault' ? ' is-hidden' : ''}`}
          hidden={tab !== 'vault'}
        >
          <VaultTab
            t={t}
            isTabActive={tab === 'vault'}
            telemetryDocs={stats.state.status === 'ready' ? stats.state.data.telemetryDocs : undefined}
            refreshNonce={nonce}
            externalQuery={externalQuery}
            activeTag={activeTag}
            onClearTag={() => {
              setSearch('')
              setExternalQuery('')
              setActiveTag(null)
            }}
            onBackHome={() => jumpTo('dashboard')}
            askRequest={askRequest}
            onCloseAsk={() => setAskRequest(null)}
            onApplyAsk={() => setAskRequest(null)}
            onAsk={(request) => setAskRequest(request)}
            onDigestChanged={bump}
            onToast={showToast}
            openRelPath={openRelPath}
            onOpenConsumed={() => setOpenRelPath(null)}
            openSectionDir={openSectionDir}
            onOpenSectionConsumed={() => setOpenSectionDir(null)}
          />
        </div>
      </div>

      {tab === 'dashboard' && askRequest?.initialAsk && (
        <AskPanel
          t={t}
          request={askRequest}
          onClose={() => setAskRequest(null)}
          onApply={() => setAskRequest(null)}
        />
      )}

      <SelectionMenu t={t} onSelect={(request) => setAskRequest(request)} />
      <AtlasToast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}

export function EmptyPanel({ t }: { t: Translate }) {
  return <EmptyState label={t('state.empty')} />
}

export function LoadingPanel({ t }: { t: Translate }) {
  return <LoadingState t={t} />
}

export function ErrorPanel({ t, message, onRetry }: { t: Translate; message: string; onRetry?: () => void }) {
  return <ErrorState t={t} message={message} onRetry={onRetry} />
}
