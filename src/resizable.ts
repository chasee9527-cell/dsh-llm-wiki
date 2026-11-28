import React from 'react'

export type PaneId = 'rail' | 'middle'

export type PaneLayout = {
  rail: number
  middle: number
  railCollapsed: boolean
}

export const RAIL_DEFAULT = 118
export const RAIL_MIN = 64
export const RAIL_MAX = 240
/** 中间列（卡片列表 / 路线 / 地图）默认与上下限。 */
export const MIDDLE_DEFAULT = 340
export const MIDDLE_MIN = 200
export const MIDDLE_MAX = 900
/** 折叠后保留的窄条宽度，里面放一个展开按钮。 */
export const COLLAPSED = 20
/** 分隔条本身占的列宽。 */
export const DIVIDER = 5

const STORAGE_KEY = 'dsh-llm-wiki:layout'

const DEFAULTS: PaneLayout = {
  rail: RAIL_DEFAULT,
  middle: MIDDLE_DEFAULT,
  railCollapsed: false,
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function readLayout(): PaneLayout {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULTS
    const parsed = JSON.parse(raw) as Partial<PaneLayout>
    return {
      rail: clamp(Number(parsed.rail) || RAIL_DEFAULT, RAIL_MIN, RAIL_MAX),
      middle: clamp(Number(parsed.middle) || MIDDLE_DEFAULT, MIDDLE_MIN, MIDDLE_MAX),
      railCollapsed: Boolean(parsed.railCollapsed),
    }
  } catch {
    return DEFAULTS
  }
}

function boundsOf(pane: PaneId) {
  return pane === 'rail'
    ? { min: RAIL_MIN, max: RAIL_MAX, fallback: RAIL_DEFAULT }
    : { min: MIDDLE_MIN, max: MIDDLE_MAX, fallback: MIDDLE_DEFAULT }
}

/**
 * 左栏与中间列可拖拽，详情列吃掉剩余空间。
 *
 * 这样「卡片列表太宽」有解：拖动中间列右侧的分隔条直接收窄它，
 * 省下来的宽度自动给到右侧正文。
 */
export function usePaneLayout(containerRef: React.RefObject<HTMLElement | null>) {
  const [layout, setLayout] = React.useState<PaneLayout>(readLayout)
  const [dragging, setDragging] = React.useState<PaneId | null>(null)
  const [width, setWidth] = React.useState(0)

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(layout))
    } catch {
      // 隐私模式下写不进去
    }
  }, [layout])

  // 容器变窄时按比例夹紧，避免中间列把详情挤没
  React.useEffect(() => {
    const element = containerRef.current
    if (!element) return
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) setWidth(entry.contentRect.width)
    })
    observer.observe(element)
    setWidth(element.clientWidth)
    return () => observer.disconnect()
  }, [containerRef])

  const apply = React.useCallback((pane: PaneId, next: number) => {
    const { min, max } = boundsOf(pane)
    setLayout((previous) => {
      if (pane === 'rail') {
        if (next < min) return { ...previous, railCollapsed: true }
        return { ...previous, rail: clamp(next, min, max), railCollapsed: false }
      }
      return { ...previous, middle: clamp(next, min, max) }
    })
  }, [])

  const toggle = React.useCallback((pane: PaneId) => {
    if (pane !== 'rail') return
    setLayout((previous) => ({ ...previous, railCollapsed: !previous.railCollapsed }))
  }, [])

  const reset = React.useCallback((pane: PaneId) => {
    const { fallback } = boundsOf(pane)
    setLayout((previous) =>
      pane === 'rail'
        ? { ...previous, rail: fallback, railCollapsed: false }
        : { ...previous, middle: fallback },
    )
  }, [])

  const startDrag = React.useCallback(
    (pane: PaneId, event: React.PointerEvent) => {
      const container = containerRef.current
      if (!container) return
      event.preventDefault()

      const rect = container.getBoundingClientRect()
      const startMiddle = layout.middle
      const startX = event.clientX

      const onMove = (moveEvent: PointerEvent) => {
        if (pane === 'rail') {
          apply('rail', moveEvent.clientX - rect.left)
          return
        }
        // 中间列的宽度 = 起点宽度 + 位移；拖动时的基准是它自己的右边界
        apply('middle', startMiddle + (moveEvent.clientX - startX))
      }
      const onUp = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        document.body.style.cursor = ''
        document.body.style.userSelect = ''
        setDragging(null)
      }

      document.body.style.cursor = 'col-resize'
      document.body.style.userSelect = 'none'
      setDragging(pane)
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
    },
    [apply, containerRef, layout.middle],
  )

  const railWidth = layout.railCollapsed ? COLLAPSED : layout.rail
  // 窄容器下让中间列最多占一半，剩下的留给正文
  const middleWidth =
    width > 0 ? Math.min(layout.middle, Math.max(width * 0.55, MIDDLE_MIN)) : layout.middle

  return {
    layout,
    dragging,
    startDrag,
    toggle,
    reset,
    apply,
    railWidth,
    middleWidth,
  }
}
