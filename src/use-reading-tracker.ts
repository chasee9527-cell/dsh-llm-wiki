import React from 'react'

import { postVaultTelemetry, type DocMemoryState } from './api'

const IDLE_PAUSE_MS = 45_000
const CHECKPOINT_SEC = 60
const MIN_FLUSH_SEC = 5

/**
 * 静默深度阅读感知 Hook（无倒计时、无红点、零打扰）：
 *  - 仅在 Vault Tab 激活 + 窗口可见 + 最近 45s 内有交互（滚动/移动/按键/划词）时累加活跃阅读秒数；
 *  - 满 60s 时静默落盘一次（防止直接关窗口丢失精读），切换文档 / 切走标签 / 窗口隐藏 / 卸载时提交剩余秒数；
 *  - Host 侧按 30 分钟会话合并窗口严格判定：<20s 忽略、20–59s 浅览、>=60s 精读，并计算艾宾浩斯记忆曲线。
 */
export function useReadingTracker({
  relPath,
  active,
  scrollRef,
  onRecorded,
}: {
  relPath: string | null
  active: boolean
  scrollRef: React.RefObject<HTMLDivElement | null>
  onRecorded?: (relPath: string, state: DocMemoryState) => void
}) {
  const onRecordedRef = React.useRef(onRecorded)
  onRecordedRef.current = onRecorded

  React.useEffect(() => {
    if (!relPath || !active || typeof window === 'undefined') return

    let pendingSec = 0
    let maxScrollPct = 0
    let lastActivityAt = Date.now()
    let checkpointSent = false

    const measureScroll = () => {
      const el = scrollRef.current
      if (!el) return
      const scrollable = el.scrollHeight - el.clientHeight
      const pct = scrollable <= 20 ? 100 : Math.min(100, Math.round((el.scrollTop / scrollable) * 100))
      if (pct > maxScrollPct) maxScrollPct = pct
    }

    const markActivity = () => {
      lastActivityAt = Date.now()
      measureScroll()
    }

    const flush = (keepalive = false) => {
      const sec = Math.round(pendingSec)
      if (sec < MIN_FLUSH_SEC) return
      pendingSec = 0
      const scrollSnapshot = maxScrollPct
      postVaultTelemetry({ relPath, activeSec: sec, maxScrollPct: scrollSnapshot }, { keepalive })
        .then((res) => {
          if (res?.recorded && res.state) {
            onRecordedRef.current?.(relPath, res.state)
          }
        })
        .catch(() => {
          // Host 未重启加载 /vault/telemetry 时静默忽略，绝不打断阅读体验
        })
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flush(true)
      } else {
        lastActivityAt = Date.now()
      }
    }

    const onBeforeUnload = () => flush(true)

    const scrollEl = scrollRef.current
    measureScroll()

    scrollEl?.addEventListener('scroll', markActivity, { passive: true })
    window.addEventListener('mousemove', markActivity, { passive: true })
    window.addEventListener('pointerdown', markActivity, { passive: true })
    window.addEventListener('keydown', markActivity, { passive: true })
    document.addEventListener('selectionchange', markActivity)
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('beforeunload', onBeforeUnload)

    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return
      if (Date.now() - lastActivityAt > IDLE_PAUSE_MS) return
      pendingSec += 1
      if (!checkpointSent && pendingSec >= CHECKPOINT_SEC) {
        checkpointSent = true
        flush(false)
      }
    }, 1000)

    return () => {
      window.clearInterval(timer)
      scrollEl?.removeEventListener('scroll', markActivity)
      window.removeEventListener('mousemove', markActivity)
      window.removeEventListener('pointerdown', markActivity)
      window.removeEventListener('keydown', markActivity)
      document.removeEventListener('selectionchange', markActivity)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('beforeunload', onBeforeUnload)
      flush(true)
    }
  }, [relPath, active, scrollRef])
}
