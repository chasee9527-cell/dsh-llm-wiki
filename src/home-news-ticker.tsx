import React from 'react'
import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiBroadcastLine,
  RiPauseLine,
  RiPlayLine,
  RiRefreshLine,
} from '@remixicon/react'

import type { TickerItem } from './api'

/**
 * 非知识类「行业动态横滚条」（模型 / 产品 / 行业）：
 * 位于每日干货主舞台与 4 卡成长条之间，低速舒缓横滚、悬停即停、点击直跳 aihot.news，不占用本地知识库。
 */
export function HomeNewsTicker({
  items,
  busy = false,
  onRefresh,
}: {
  items: TickerItem[]
  busy?: boolean
  onRefresh?: () => void
}) {
  const [paused, setPaused] = React.useState(false)
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div
      className={`atlas-ticker${paused ? ' is-paused' : ''}${collapsed ? ' is-collapsed' : ''}`}
      aria-label="今日 AI 行业脉动"
    >
      <span className="atlas-ticker__badge">
        <RiBroadcastLine className="size-3.5 shrink-0" aria-hidden />
        <span>今日 AI 脉动</span>
      </span>

      {collapsed ? (
        <span className="atlas-ticker__empty">
          已收起行业快讯条（模型 / 产品 / 行业 · {items.length} 条）
        </span>
      ) : items.length > 0 ? (
        <div className="atlas-ticker__window">
          <div className="atlas-ticker__track">
            {[0, 1].map((copy) => (
              <span
                className="atlas-ticker__set"
                key={copy}
                aria-hidden={copy ? true : undefined}
              >
                {items.map((item) => (
                  <a
                    className="atlas-ticker__item"
                    href={item.aihotUrl || item.url}
                    key={`${copy}-${item.aihotUrl || item.url}`}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={copy ? -1 : undefined}
                    title={`${item.categoryLabel} · ${item.title}（点击跳转 AIHOT）`}
                  >
                    <em className="atlas-ticker__cat" data-cat={item.category}>
                      {item.categoryLabel}
                    </em>
                    <span>{item.title}</span>
                  </a>
                ))}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <span className="atlas-ticker__empty">
          {busy ? '正在同步今日模型 / 产品 / 行业脉动…' : '暂未拉取到今日行业脉动'}
        </span>
      )}

      <div className="atlas-ticker__controls">
        {!collapsed && items.length === 0 && onRefresh && (
          <button
            type="button"
            className="atlas-ticker__ctrl"
            title="重新同步行业脉动"
            aria-label="重新同步行业脉动"
            disabled={busy}
            onClick={onRefresh}
          >
            <RiRefreshLine className="size-3.5" aria-hidden />
          </button>
        )}
        {!collapsed && items.length > 0 && (
          <button
            type="button"
            className="atlas-ticker__ctrl"
            title={paused ? '继续滚动' : '暂停滚动'}
            aria-label={paused ? '继续滚动' : '暂停滚动'}
            onClick={() => setPaused((v) => !v)}
          >
            {paused ? <RiPlayLine className="size-3.5" aria-hidden /> : <RiPauseLine className="size-3.5" aria-hidden />}
          </button>
        )}
        <button
          type="button"
          className="atlas-ticker__ctrl"
          title={collapsed ? '展开行业脉动' : '收起行业脉动'}
          aria-label={collapsed ? '展开行业脉动' : '收起行业脉动'}
          onClick={() => setCollapsed((v) => !v)}
        >
          {collapsed ? <RiArrowDownSLine className="size-3.5" aria-hidden /> : <RiArrowUpSLine className="size-3.5" aria-hidden />}
        </button>
      </div>
    </div>
  )
}
