import React from 'react'
import { RiArrowGoBackLine, RiCheckLine, RiCloseLine, RiErrorWarningLine, RiFilter3Line } from '@remixicon/react'

export type AtlasToastItem = {
  id: number
  message: string
  tone?: 'success' | 'info' | 'warn'
  actionLabel?: string
  onAction?: () => void
}

/**
 * 全局非阻断底部悬浮轻提示（支持一键撤销 Undo / 平滑跳转定位）。
 * 不打断当前阅读与操作，4.2 秒后柔和淡出，悬停时暂停倒计时。
 */
export function AtlasToast({
  toast,
  onDismiss,
}: {
  toast: AtlasToastItem | null
  onDismiss: () => void
}) {
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (!toast || paused) return
    const timer = window.setTimeout(onDismiss, 4200)
    return () => window.clearTimeout(timer)
  }, [toast, paused, onDismiss])

  if (!toast) return null

  const tone = toast.tone ?? 'success'
  const Icon =
    tone === 'warn' ? RiErrorWarningLine : tone === 'info' ? RiFilter3Line : RiCheckLine

  return (
    <div className="atlas-toast-layer" role="status" aria-live="polite">
      <div
        key={toast.id}
        className={`atlas-toast is-${tone}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <span className="atlas-toast__icon" aria-hidden="true">
          <Icon className="size-3.5" />
        </span>
        <span className="atlas-toast__msg">{toast.message}</span>
        {toast.actionLabel && toast.onAction && (
          <button
            type="button"
            className="atlas-toast__action"
            onClick={() => {
              const fn = toast.onAction
              onDismiss()
              fn?.()
            }}
          >
            {tone === 'success' && <RiArrowGoBackLine className="size-3" aria-hidden />}
            {toast.actionLabel}
          </button>
        )}
        <button
          type="button"
          className="atlas-toast__close"
          aria-label="关闭提示"
          onClick={onDismiss}
        >
          <RiCloseLine className="size-3.5" aria-hidden />
        </button>
      </div>
    </div>
  )
}
