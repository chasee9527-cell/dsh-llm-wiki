import React from 'react'
import { RiBookmarkFill, RiExternalLinkLine, RiSparklingLine } from '@remixicon/react'

import { Button } from './components/base/buttons/button'
import { ButtonGroup, ButtonGroupItem } from './components/base/buttons/button-group'
import { Chip } from './components/base/badges/chip'

import type { DigestStatus, DocMemoryState, VaultDoc } from './api'
import { AskPanel, type AskRequest } from './ask-panel'
import { Markdown } from './markdown'
import { describeMemoryFootprint, getMemoryDisplay } from './memory-meta'
import type { Translate } from './types'

const DIGEST_OPTIONS: Array<{ id: DigestStatus; labelKey: string }> = [
  { id: 'ingested', labelKey: 'digest.ingested' },
  { id: 'linked', labelKey: 'digest.linked' },
  { id: 'practiced', labelKey: 'digest.practiced' },
]

/** 双链目标可能写成 `路径/文件`、`文件`、`文件.md`，都试一遍。 */
function buildWikiResolver(doc: VaultDoc): (target: string) => string | null {
  const map = new Map<string, string>()
  const byName = new Map<string, string | null>()

  const remember = (target: string, relPath: string) => {
    map.set(target, relPath)
    map.set(target.replace(/\.md$/i, ''), relPath)
    const name = (relPath.split('/').pop() ?? relPath).replace(/\.md$/i, '')
    if (!byName.has(name)) byName.set(name, relPath)
    else if (byName.get(name) !== relPath) byName.set(name, null) // 重名不猜
  }

  for (const link of [...doc.wikiTargets, ...doc.resolvedLinks]) {
    if (link.relPath) remember(link.target, link.relPath)
  }
  remember(doc.relPath, doc.relPath)

  return (target: string) => {
    const key = target.trim()
    const direct = map.get(key) ?? map.get(key.replace(/\.md$/i, ''))
    if (direct) return direct
    const name = (key.split('/').pop() ?? key).replace(/\.md$/i, '')
    return byName.get(name) ?? null
  }
}

/**
 * 知识库普通文档的详情栏：Markdown 正文 + 元数据 + 消化三态 + 就地问答。
 *
 * `data-atlas-detail` / `data-atlas-body` 是选中浮层的锚点：浮层只在这两个标记
 * 之内生效，避免在左栏、列表里划词时也弹出来。
 */
export function VaultDocDetail({
  t,
  doc,
  memory,
  status,
  statusBusy,
  onStatusChange,
  onOpenDoc,
  onAsk,
  askRequest,
  onCloseAsk,
  onApplyAsk,
}: {
  t: Translate
  doc: VaultDoc
  memory?: DocMemoryState | null
  status: DigestStatus
  statusBusy: boolean
  onStatusChange: (next: DigestStatus) => void
  onOpenDoc: (relPath: string) => void
  onAsk: (request: AskRequest) => void
  askRequest: AskRequest | null
  onCloseAsk: () => void
  onApplyAsk: (text: string) => void
}) {
  const resolveWiki = React.useMemo(() => buildWikiResolver(doc), [doc])
  const context = React.useMemo(() => ({ resolveWiki, onOpenDoc }), [resolveWiki, onOpenDoc])

  const meta = doc.meta
  // 消化状态只对外部收录资料（10_原始资料）与沉淀它们的 Wiki 页有意义。
  const canDigest =
    Boolean(meta.digestStatus) ||
    meta.section === '10_原始资料' ||
    doc.backlinks.some((link) => link.section === '10_原始资料')

  function askThisDoc() {
    onAsk({
      mode: 'ask',
      text: meta.excerpt,
      fieldText: '',
      cardId: doc.relPath,
      field: '',
      card: doc.title,
      question: '',
      context: doc.content.slice(0, 1800),
      sourceType: 'vault-doc',
      docPath: doc.relPath,
    })
  }

  return (
    <article
      className="dsh-llm-wiki__detail"
      data-atlas-detail
      data-atlas-body
      data-card-id={doc.relPath}
      data-card={doc.title}
      data-question=""
      data-source-type="vault-doc"
      data-doc-path={doc.relPath}
    >
      <header className="dsh-llm-wiki__detail-head">
        <div className="dsh-llm-wiki__eyebrow">
          {meta.section}
          {meta.type ? ` · ${meta.type}` : ''}
        </div>
        <h2 className="dsh-llm-wiki__detail-title">{doc.title}</h2>

        <div className="dsh-llm-wiki__chips">
          {meta.platform && <Chip variant="caption" color="soft">{meta.platform}</Chip>}
          {meta.author && <Chip variant="caption" color="soft">{meta.author}</Chip>}
          {meta.date && <Chip variant="caption" color="neutral">{meta.date}</Chip>}
          {memory && memory.tier !== 'unread' && (
            <Chip variant="caption" color={getMemoryDisplay(memory.tier).chipColor} className="gap-1">
              <RiBookmarkFill className="size-3 shrink-0" aria-hidden />
              {describeMemoryFootprint(memory)}
            </Chip>
          )}
          {(meta.tags ?? []).slice(0, 4).map((tag) => (
            <Chip key={tag} variant="caption" color="orange">#{tag}</Chip>
          ))}
          {meta.sourceUrl && (
            <a className="atlas-inline-chip is-link" href={meta.sourceUrl} target="_blank" rel="noreferrer">
              {t('vault.source')} <RiExternalLinkLine className="size-3" aria-hidden />
            </a>
          )}
          {!meta.platform && !meta.author && !meta.date && (
            <Chip variant="caption" color="neutral">{t('vault.unlabeled')}</Chip>
          )}
        </div>

        <div className="dsh-llm-wiki__detail-actions">
          {canDigest && (
            <ButtonGroup size="small" aria-label={t('digest.label')}>
              {DIGEST_OPTIONS.map((option) => (
                <ButtonGroupItem
                  key={option.id}
                  size="small"
                  selected={status === option.id}
                  disabled={statusBusy}
                  onClick={() => onStatusChange(option.id)}
                >
                  {t(option.labelKey)}
                </ButtonGroupItem>
              ))}
            </ButtonGroup>
          )}
          <Button size="small" variant="primary" leadingIcon={RiSparklingLine} onClick={askThisDoc}>
            {t('vault.askDoc')}
          </Button>
        </div>
      </header>

      <div className="dsh-llm-wiki__detail-body" data-atlas-body>
        {doc.content.trim() ? (
          <Markdown content={doc.content} context={context} />
        ) : (
          <p className="dsh-llm-wiki__note">{t('vault.emptyBody')}</p>
        )}

        {doc.backlinks.length > 0 && (
          <section className="dsh-llm-wiki__section">
            <h3 className="dsh-llm-wiki__section-title">
              {t('vault.backlinks')}
              <span className="dsh-llm-wiki__row-count">{doc.backlinks.length}</span>
            </h3>
            <div className="dsh-llm-wiki__chips">
              {doc.backlinks.map((link) => (
                <button
                  key={link.relPath}
                  type="button"
                  className="dsh-llm-wiki__chip is-link"
                  title={link.relPath}
                  onClick={() => onOpenDoc(link.relPath)}
                >
                  {link.title}
                </button>
              ))}
            </div>
          </section>
        )}

        <footer className="dsh-llm-wiki__source">
          {t('vault.path')}：<code>{doc.relPath}</code>
        </footer>
      </div>

      <AskPanel t={t} request={askRequest} onClose={onCloseAsk} onApply={onApplyAsk} />
    </article>
  )
}
