import React from 'react'
import { RiSparklingLine } from '@remixicon/react'

import type { AskRequest } from './ask-panel'
import type { Translate } from './types'

type Spot = AskRequest & { left: number; top: number; below: boolean }

export function SelectionMenu({
  t,
  onSelect,
}: {
  t: Translate
  onSelect: (request: AskRequest) => void
}) {
  const [spot, setSpot] = React.useState<Spot | null>(null)
  const layerRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    let timer = 0

    const read = () => {
      const selection = window.getSelection()
      const layer = layerRef.current
      if (!selection || selection.isCollapsed || !layer) {
        setSpot(null)
        return
      }
      const text = selection.toString().trim()
      if (text.length < 2) {
        setSpot(null)
        return
      }

      const range = selection.getRangeAt(0)
      const node = range.commonAncestorContainer
      const element = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement
      const scope = element?.closest('[data-atlas-detail]') as HTMLElement | null
      if (!scope || !element?.closest('[data-atlas-body]')) {
        setSpot(null)
        return
      }

      const rect = range.getBoundingClientRect()
      const origin = layer.getBoundingClientRect()
      const above = rect.top - origin.top - 8
      const below = above < 44

      setSpot({
        mode: 'ask',
        text: text.slice(0, 600),
        fieldText: '',
        cardId: scope.dataset.cardId ?? '',
        field: '',
        card: scope.dataset.card ?? '',
        question: scope.dataset.question ?? '',
        context: (range.startContainer.parentElement?.textContent ?? '').trim().slice(0, 400),
        sourceType: 'vault-doc',
        docPath: scope.dataset.docPath || undefined,
        left: Math.min(Math.max(rect.left - origin.left + rect.width / 2, 96), origin.width - 96),
        top: below ? rect.bottom - origin.top + 8 : above,
        below,
      })
    }

    const onChange = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(read, 120)
    }
    const hide = () => setSpot(null)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hide()
    }

    document.addEventListener('selectionchange', onChange)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', hide, true)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('selectionchange', onChange)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', hide, true)
    }
  }, [])

  function pick() {
    if (!spot) return
    const { left: _left, top: _top, below: _below, ...payload } = spot
    onSelect({ ...payload, mode: 'ask' })
    window.getSelection()?.removeAllRanges()
    setSpot(null)
  }

  return (
    <div className="dsh-llm-wiki__selection-layer" ref={layerRef} aria-hidden={!spot}>
      {spot && (
        <div
          className={`dsh-llm-wiki__selection atlas-selection-pop${spot.below ? ' is-below' : ''}`}
          style={{ left: spot.left, top: spot.top }}
          role="toolbar"
          aria-label={t('ask.label')}
          onMouseDown={(event) => event.preventDefault()}
        >
          <button type="button" onClick={pick}>
            <RiSparklingLine className="size-3.5 text-[var(--atlas-accent)]" aria-hidden />
            {t('ask.ask')}
          </button>
        </div>
      )}
    </div>
  )
}
