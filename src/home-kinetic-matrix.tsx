import React from 'react'
import { RiSparkling2Fill } from '@remixicon/react'

import type { VaultWordMatrix, VaultWordMatrixEntry } from './api'
import type { Translate } from './types'

const GLYPHS = ['∑', '⊕', '∴', 'ħ', '↗', '◈', '⊥', '⌘', '↕', 'λ', '≡', '≈', '◊', '∆', '⊗']
/** 与全站暖石矿石色系同温的暗底微光解码色，告别刺眼霓虹彩虹 */
const ACCENTS = ['#e48979', '#deb072', '#7bc0a3', '#8ea4c2', '#d6c8b6']

type RowSpec = {
  id: string
  words: VaultWordMatrixEntry[]
}

/** 把高频标签自动排布成 Corca 风格 5–7 行菱形对称词阵，最高频词锁定正中央。 */
function buildPyramidRows(matrix: VaultWordMatrix): RowSpec[] {
  const words = matrix.words
  if (!words.length) return []

  const center = words[0]
  const rest = words.slice(1)

  const patterns: number[][] =
    rest.length >= 16
      ? [[2], [3], [3], [1, 1], [3], [3], [2]]
      : rest.length >= 10
        ? [[2], [3], [1, 1], [3], [2]]
        : [[2], [1, 1], [2]]

  const centerRowIdx = Math.floor(patterns.length / 2)
  let cursor = 0
  const rows: RowSpec[] = []

  for (let r = 0; r < patterns.length; r += 1) {
    if (r === centerRowIdx) {
      const left = rest[cursor++]
      const right = rest[cursor++]
      const line: VaultWordMatrixEntry[] = []
      if (left) line.push(left)
      line.push(center)
      if (right) line.push(right)
      rows.push({ id: `row-${r}`, words: line })
    } else {
      const want = patterns[r][0]
      const slice = rest.slice(cursor, cursor + want)
      cursor += slice.length
      if (slice.length > 0) rows.push({ id: `row-${r}`, words: slice })
    }
  }

  return rows
}

type CellRecord = {
  node: HTMLSpanElement
  original: string
  cx: number
  cy: number
}

type ActiveScramble = {
  record: CellRecord
  color: string
  until: number
  lastSwap: number
}

/**
 * 复刻 Corca 动态字阵封面卡（零重绘 / 零回流满帧版）：
 * - 100% 由知识库真实高频标签驱动（最高频标签为纯白中心锚点）；
 * - 仅在 pointerEnter / Resize 时缓存一次所有字符相对坐标；
 * - 指针划过期间完全不触发 React re-render，直接由单 rAF 循环更新命中字符节点，稳跑 120fps；
 * - 尊重系统 prefers-reduced-motion。
 */
export function HomeKineticMatrix({
  t,
  matrix,
  activeNotes,
  collectedCount,
  isFallback,
  onSelectTag,
}: {
  t: Translate
  matrix?: VaultWordMatrix
  activeNotes: number
  collectedCount: number
  isFallback?: boolean
  onSelectTag: (query: string) => void
}) {
  const rows = React.useMemo(
    () => (matrix ? buildPyramidRows(matrix) : []),
    [matrix],
  )

  const cardRef = React.useRef<HTMLElement | null>(null)
  const cellsRef = React.useRef<Map<string, CellRecord>>(new Map())
  const activeRef = React.useRef<Map<string, ActiveScramble>>(new Map())
  const cardRectRef = React.useRef<DOMRect | null>(null)
  const rafRef = React.useRef<number | null>(null)
  const reducedMotionRef = React.useRef(false)

  React.useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const sync = () => {
      reducedMotionRef.current = Boolean(mq?.matches)
    }
    sync()
    mq?.addEventListener?.('change', sync)
    return () => mq?.removeEventListener?.('change', sync)
  }, [])

  const measureCells = React.useCallback(() => {
    const card = cardRef.current
    if (!card) return
    const cRect = card.getBoundingClientRect()
    cardRectRef.current = cRect
    for (const rec of cellsRef.current.values()) {
      const r = rec.node.getBoundingClientRect()
      rec.cx = r.left - cRect.left + r.width / 2
      rec.cy = r.top - cRect.top + r.height / 2
    }
  }, [])

  React.useEffect(() => {
    const card = cardRef.current
    if (!card || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => {
      cardRectRef.current = null
    })
    ro.observe(card)
    return () => ro.disconnect()
  }, [])

  const resetNode = React.useCallback((rec: CellRecord) => {
    rec.node.textContent = rec.original
    rec.node.classList.remove('is-scrambled')
    rec.node.style.color = ''
    rec.node.style.borderColor = ''
    rec.node.style.backgroundColor = ''
  }, [])

  const runLoop = React.useCallback(() => {
    if (rafRef.current !== null) return
    const step = (now: number) => {
      const active = activeRef.current
      for (const [key, item] of active.entries()) {
        if (now >= item.until) {
          resetNode(item.record)
          active.delete(key)
        } else if (now - item.lastSwap >= 54) {
          item.record.node.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          item.lastSwap = now
        }
      }
      if (active.size > 0) {
        rafRef.current = window.requestAnimationFrame(step)
      } else {
        rafRef.current = null
      }
    }
    rafRef.current = window.requestAnimationFrame(step)
  }, [resetNode])

  React.useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
      for (const item of activeRef.current.values()) resetNode(item.record)
      activeRef.current.clear()
    }
  }, [resetNode])

  const onPointerEnter = React.useCallback(() => {
    if (!reducedMotionRef.current) measureCells()
  }, [measureCells])

  const onPointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (reducedMotionRef.current) return
      if (!cardRectRef.current) measureCells()
      const cRect = cardRectRef.current
      if (!cRect) return

      const px = event.clientX - cRect.left
      const py = event.clientY - cRect.top
      const now = performance.now()
      const radiusSq = 56 * 56
      let hit = false

      for (const [key, rec] of cellsRef.current.entries()) {
        const dx = px - rec.cx
        const dy = py - rec.cy
        if (dx * dx + dy * dy <= radiusSq) {
          const existing = activeRef.current.get(key)
          if (!existing || now > existing.until - 80) {
            const color = existing?.color ?? ACCENTS[Math.floor(Math.random() * ACCENTS.length)]
            rec.node.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            rec.node.classList.add('is-scrambled')
            rec.node.style.color = color
            rec.node.style.borderColor = color
            rec.node.style.backgroundColor = `color-mix(in srgb, ${color} 15%, transparent)`
            activeRef.current.set(key, {
              record: rec,
              color,
              until: now + 210 + Math.random() * 120,
              lastSwap: now,
            })
            hit = true
          }
        }
      }

      if (hit) runLoop()
    },
    [measureCells, runLoop],
  )

  const centerText = matrix?.center?.text ?? '知识库'
  const centerCount = matrix?.center?.count ?? activeNotes

  return (
    <section
      ref={cardRef}
      className="atlas-kinetic-card"
      aria-label={t('matrix.eyebrow')}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
    >
      <div className="atlas-kinetic-card__head">
        <span className="atlas-kinetic-card__eyebrow">
          <RiSparkling2Fill className="size-3.5 text-[var(--atlas-accent)]" aria-hidden />
          {t('matrix.eyebrow')}
        </span>
        <span className="atlas-kinetic-card__anchor-pill" title={`高频标签 #1 · ${centerText}`}>
          #{centerText} · {centerCount}
        </span>
      </div>

      <div className="atlas-kinetic-card__stage">
        {rows.map((row) => (
          <div key={row.id} className="atlas-kinetic-card__row">
            {row.words.map((word) => {
              const chars = Array.from(word.text)
              return (
                <button
                  key={`${row.id}-${word.text}`}
                  type="button"
                  className={`atlas-kinetic-word${word.isCenter ? ' is-center' : ''}`}
                  title={`${word.text}${word.count ? ` · ${word.count} 篇` : ''}`}
                  onClick={() => onSelectTag(word.query)}
                >
                  {chars.map((char, idx) => {
                    const key = `${row.id}:${word.text}:${idx}`
                    const isWide = /[^\x00-\x7f]/.test(char)
                    return (
                      <span
                        key={key}
                        ref={(el) => {
                          if (el) {
                            const prev = cellsRef.current.get(key)
                            cellsRef.current.set(key, {
                              node: el,
                              original: char,
                              cx: prev?.cx ?? 0,
                              cy: prev?.cy ?? 0,
                            })
                          } else {
                            cellsRef.current.delete(key)
                            activeRef.current.delete(key)
                          }
                        }}
                        className={`atlas-kinetic-char${isWide ? ' is-cjk' : ''}`}
                      >
                        {char}
                      </span>
                    )
                  })}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <footer className="atlas-kinetic-card__foot">
        <span className="atlas-kinetic-card__pulse">
          <i aria-hidden="true" />
          {activeNotes} 篇活跃 · {collectedCount} 篇收录
        </span>
        <span className="atlas-kinetic-card__hint">
          {isFallback ? '重启 DSH 可同步 YAML 标签' : t('matrix.hint')}
        </span>
      </footer>
    </section>
  )
}
