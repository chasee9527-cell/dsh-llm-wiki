import React from 'react'
import {
  RiCloseLine,
  RiRefreshLine,
  RiSendPlane2Line,
  RiSparklingLine,
} from '@remixicon/react'

import { Button } from './components/base/buttons/button'
import { IconButton } from './components/base/buttons/icon-button'
import type { Translate } from './types'

export type AskMode = 'ask'
export type AskSource = 'vault-doc'

export type AskRequest = {
  mode: AskMode
  text: string
  fieldText: string
  cardId: string
  field: string
  card: string
  question: string
  context: string
  sourceType?: AskSource
  docPath?: string
  initialAsk?: string
}

type Exchange = { question: string; answer: string }

export function plain(text: string): string {
  return text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1')
}

async function stream(
  payload: Record<string, unknown>,
  onDelta: (text: string) => void,
  signal: AbortSignal,
): Promise<void> {
  const response = await fetch('/api/llm-wiki/ask', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })
  if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`)

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let failure = ''

  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })

    let index = buffer.indexOf('\n')
    while (index >= 0) {
      const line = buffer.slice(0, index)
      buffer = buffer.slice(index + 1)
      index = buffer.indexOf('\n')
      if (!line.trim()) continue

      let event: { type?: string; text?: string; message?: string }
      try {
        event = JSON.parse(line)
      } catch {
        continue
      }
      if (event.type === 'delta' && event.text) onDelta(event.text)
      else if (event.type === 'error') failure = event.message ?? '生成失败'
    }
  }

  if (failure) throw new Error(failure)
}

export function AskPanel({
  t,
  request,
  onClose,
}: {
  t: Translate
  request: AskRequest | null
  onClose: () => void
  onApply?: (text: string) => void
}) {
  const [question, setQuestion] = React.useState('')
  const [answer, setAnswer] = React.useState('')
  const [exchanges, setExchanges] = React.useState<Exchange[]>([])
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState('')

  const abortRef = React.useRef<AbortController | null>(null)
  const autoReqRef = React.useRef<AskRequest | null>(null)

  React.useEffect(() => {
    abortRef.current?.abort()
    setQuestion('')
    setAnswer('')
    setExchanges([])
    setBusy(false)
    setError('')
    return () => abortRef.current?.abort()
  }, [request])

  React.useEffect(() => {
    if (!request) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [request, onClose])

  React.useEffect(() => {
    if (!request?.initialAsk || autoReqRef.current === request) return
    autoReqRef.current = request
    const prompt = request.initialAsk
    const timer = window.setTimeout(() => void run(prompt), 60)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request])

  if (!request) return null

  const keyword = t('ask.ask')

  async function run(questionText: string) {
    const request0 = request
    if (!request0) return
    const controller = new AbortController()
    abortRef.current = controller
    setBusy(true)
    setError('')
    setAnswer('')

    try {
      await stream(
        {
          mode: 'ask',
          card: request0.card,
          question: request0.question,
          text: request0.text,
          context: request0.context,
          sourceType: 'vault-doc',
          docPath: request0.docPath,
          ask: questionText,
          history: exchanges,
        },
        (delta) => setAnswer((current) => current + delta),
        controller.signal,
      )
      setAnswer((current) => {
        setExchanges((previous) => [...previous, { question: questionText, answer: plain(current) }])
        return current
      })
      setQuestion('')
    } catch (cause) {
      if (!controller.signal.aborted) {
        setError(cause instanceof Error ? cause.message : String(cause))
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="dsh-llm-wiki__ask atlas-ask-drawer" aria-label={keyword} aria-live="polite">
      <header className="dsh-llm-wiki__ask-head">
        <span className="atlas-ask-drawer__title">
          <RiSparklingLine className="size-4 text-[var(--atlas-accent)]" aria-hidden />
          <span>{keyword}</span>
          {request.card && <span className="atlas-ask-drawer__card">{request.card}</span>}
        </span>
        <div className="dsh-llm-wiki__ask-actions">
          {exchanges.length > 0 && (
            <IconButton
              size="small"
              icon={RiRefreshLine}
              aria-label={t('state.retry')}
              title={t('state.retry')}
              onClick={() => {
                setExchanges([])
                setAnswer('')
                setError('')
              }}
            />
          )}
          <IconButton
            size="small"
            icon={RiCloseLine}
            aria-label={`${t('ask.close')} (Esc)`}
            title={`${t('ask.close')} (Esc)`}
            onClick={onClose}
          />
        </div>
      </header>

      {request.text && <p className="dsh-llm-wiki__ask-quote">{request.text}</p>}

      <div className="dsh-llm-wiki__ask-row">
        <input
          className="dsh-llm-wiki__ask-input"
          value={question}
          autoFocus
          placeholder={t('ask.questionPlaceholder')}
          aria-label={t('ask.questionPlaceholder')}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && question.trim() && !busy) run(question.trim())
          }}
        />
        <Button
          size="small"
          variant="primary"
          leadingIcon={RiSendPlane2Line}
          disabled={busy || !question.trim()}
          onClick={() => run(question.trim())}
        >
          {t('ask.send')}
        </Button>
      </div>

      {(answer || busy) && (
        <div className="dsh-llm-wiki__ask-answer">
          {answer ? (
            <p>{plain(answer)}</p>
          ) : (
            <div className="atlas-ask-loading">
              <span className="dsh-llm-wiki__spinner" aria-hidden="true" />
              <span>正在生成回答…</span>
            </div>
          )}
        </div>
      )}

      {error && <span className="dsh-llm-wiki__ask-error atlas-error-shake">{error}</span>}
    </section>
  )
}
