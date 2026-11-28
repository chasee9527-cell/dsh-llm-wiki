import React from 'react'
import { RiRefreshLine } from '@remixicon/react'

import { Button } from './components/base/buttons/button'
import type { Translate } from './types'

/**
 * 加载中：延迟 150ms 才现身，避免极快本地请求闪一下转圈（苹果级克制标准）。
 */
export function LoadingState({ t, labelKey = 'state.loading' }: { t: Translate; labelKey?: string }) {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 150)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return <div className="dsh-llm-wiki__state" role="status" aria-live="polite" />

  return (
    <div className="dsh-llm-wiki__state atlas-fade-in" role="status" aria-live="polite">
      <span className="dsh-llm-wiki__spinner" aria-hidden="true" />
      <span>{t(labelKey)}</span>
    </div>
  )
}

export function ErrorState({
  t,
  message,
  hint,
  onRetry,
}: {
  t: Translate
  message: string
  hint?: string
  onRetry?: () => void
}) {
  return (
    <div className="dsh-llm-wiki__state is-error atlas-error-shake" role="alert">
      <code className="dsh-llm-wiki__state-message">{message}</code>
      {hint && <p className="dsh-llm-wiki__state-hint">{hint}</p>}
      {onRetry && (
        <Button size="small" variant="secondary" leadingIcon={RiRefreshLine} onClick={onRetry}>
          {t('state.retry')}
        </Button>
      )}
    </div>
  )
}

export function EmptyState({ label }: { label: string }) {
  return <p className="dsh-llm-wiki__empty">{label}</p>
}
