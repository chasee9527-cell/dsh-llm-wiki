import React from 'react'

import { ArrowLeftIcon, ArrowRightIcon } from './icons'
import { MIDDLE_MAX, MIDDLE_MIN, RAIL_MAX, RAIL_MIN, type PaneId } from './resizable'
import type { Translate } from './types'

/** 分隔条：可拖动、双击恢复默认、←→ 微调、Home 折叠 / End 展开（仅左栏）。 */
export function PaneDivider({
  t,
  pane,
  value,
  collapsed,
  dragging,
  onDrag,
  onReset,
  onToggle,
  onAdjust,
}: {
  t: Translate
  pane: PaneId
  value: number
  collapsed: boolean
  dragging: boolean
  onDrag: (pane: PaneId, event: React.PointerEvent) => void
  onReset: (pane: PaneId) => void
  onToggle: (pane: PaneId) => void
  onAdjust: (pane: PaneId, width: number) => void
}) {
  const min = pane === 'rail' ? RAIL_MIN : MIDDLE_MIN
  const max = pane === 'rail' ? RAIL_MAX : MIDDLE_MAX
  const label = pane === 'rail' ? t('pane.rail') : t('pane.middle')

  return (
    <div
      className={`dsh-llm-wiki__divider${dragging ? ' is-dragging' : ''}`}
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={0}
      onPointerDown={(event) => onDrag(pane, event)}
      onDoubleClick={() => onReset(pane)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          onAdjust(pane, value - 16)
        } else if (event.key === 'ArrowRight') {
          event.preventDefault()
          onAdjust(pane, value + 16)
        } else if (event.key === 'Home') {
          event.preventDefault()
          if (!collapsed) onToggle(pane)
        } else if (event.key === 'End') {
          event.preventDefault()
          if (collapsed) onToggle(pane)
        }
      }}
    >
      <span aria-hidden="true" />
    </div>
  )
}

/** 折叠后留在窄条里的展开按钮。 */
export function PaneHandle({
  side,
  onExpand,
  label,
}: {
  side: 'left' | 'right'
  onExpand: () => void
  label: string
}) {
  return (
    <button
      type="button"
      className="dsh-llm-wiki__pane-handle"
      aria-label={label}
      title={label}
      onClick={onExpand}
    >
      {side === 'left' ? <ArrowRightIcon /> : <ArrowLeftIcon />}
    </button>
  )
}
