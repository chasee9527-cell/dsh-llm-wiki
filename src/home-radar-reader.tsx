import React from 'react'
import {
  RiArrowLeftLine,
  RiBookmarkLine,
  RiCheckLine,
  RiCloseLine,
  RiExternalLinkLine,
  RiFileTextLine,
  RiLinksLine,
  RiRefreshLine,
  RiSparklingLine,
} from '@remixicon/react'

import { Button } from './components/base/buttons/button'
import { ButtonGroup, ButtonGroupItem } from './components/base/buttons/button-group'
import { Chip, type ChipColor } from './components/base/badges/chip'

import {
  analyzeRadar,
  fetchRadarItem,
  postRadarDecide,
  type RadarAnalysis,
  type RadarDetail,
  type RadarItem,
  type RadarRelation,
} from './api'
import { Markdown } from './markdown'
import type { AtlasToastItem } from './toast'

type Props = {
  item: RadarItem
  date: string
  onBack: () => void
  onOpenDoc: (path: string) => void
  onChanged: () => void
  onRefresh: () => void
  onToast: (toast: Omit<AtlasToastItem, 'id'>) => void
}

const REL_META: Record<RadarRelation['relation'], { label: string; color: ChipColor }> = {
  corroborates: { label: '互相印证', color: 'orange' },
  extends: { label: '补充演进', color: 'soft' },
  contrasts: { label: '观点碰撞', color: 'orange' },
  novel: { label: '新视角', color: 'soft' },
}

export function HomeRadarReader({
  item,
  date,
  onBack,
  onOpenDoc,
  onChanged,
  onRefresh,
  onToast,
}: Props) {
  const [detail, setDetail] = React.useState<RadarDetail | null>(null)
  const [analysis, setAnalysis] = React.useState<RadarAnalysis | null>(null)
  const [analyzing, setAnalyzing] = React.useState(false)
  const [error, setError] = React.useState('')
  const [analysisError, setAnalysisError] = React.useState('')
  const [language, setLanguage] = React.useState<'zh' | 'original'>('zh')
  const [activeHeading, setActiveHeading] = React.useState<string | null>(null)
  const [decidingAction, setDecidingAction] = React.useState<'ingest' | 'later' | 'dismiss' | null>(null)
  const bodyRef = React.useRef<HTMLDivElement | null>(null)
  const analyzeAbortRef = React.useRef<AbortController | null>(null)

  const runAnalysis = React.useCallback(
    (force = false) => {
      analyzeAbortRef.current?.abort()
      const controller = new AbortController()
      analyzeAbortRef.current = controller
      setAnalyzing(true)
      setAnalysisError('')
      analyzeRadar(item.id, date, controller.signal, force)
        .then((res) => {
          if (!controller.signal.aborted) setAnalysis(res)
        })
        .catch((e) => {
          if (!controller.signal.aborted) setAnalysisError(String(e?.message || e))
        })
        .finally(() => {
          if (!controller.signal.aborted) setAnalyzing(false)
        })
    },
    [item.id, date],
  )

  React.useEffect(() => {
    const controller = new AbortController()
    setDetail(null)
    setAnalysis(null)
    setError('')
    setAnalysisError('')
    setLanguage('zh')
    setActiveHeading(null)

    fetchRadarItem(item.id, date, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return
        setDetail(result.detail)
        runAnalysis(false)
      })
      .catch((e) => {
        if (!controller.signal.aborted) setError(String(e?.message || e))
      })

    return () => {
      controller.abort()
      analyzeAbortRef.current?.abort()
    }
  }, [item.id, date, runAnalysis])

  async function decide(action: 'ingest' | 'later' | 'dismiss') {
    if (decidingAction) return
    setDecidingAction(action)
    try {
      const result = await postRadarDecide(item.id, action)
      onRefresh()
      if (action === 'ingest') {
        onChanged()
        onToast({
          tone: result.boardUpdated ? 'success' : 'warn',
          message: result.contentProvenance === 'extracted'
            ? (result.boardUpdated ? '已基于提取正文精编入库并更新看板' : '已基于提取正文精编入库，看板未更新')
            : result.boardUpdated
              ? '已按 6 段式规范基于公开导读入库并更新看板'
              : '文章已入库，但收录看板未自动追加，请检查格式',
          actionLabel: result.relPath ? '去精读' : undefined,
          onAction: result.relPath ? () => onOpenDoc(result.relPath!) : undefined,
        })
      } else if (action === 'later') {
        onToast({ tone: 'info', message: '已标为「稍后处理」' })
      } else {
        onToast({ tone: 'info', message: '已忽略，后续巡检将自动去重' })
      }
      onBack()
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setDecidingAction(null)
    }
  }

  const body = language === 'zh' ? detail?.chineseBody : detail?.originalBody
  const score = detail?.aiScore || item.aiScore
  const pubTime = item.publishedAt
    ? new Date(item.publishedAt).toLocaleString('zh-CN', {
        timeZone: 'Asia/Shanghai',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null

  return (
    <section className="atlas-reader" aria-label={item.title}>
      {/* 顶栏：返回日报 + 元信息 + 外链 */}
      <header className="atlas-reader__topbar">
        <Button size="small" variant="secondary" leadingIcon={RiArrowLeftLine} onClick={onBack}>
          返回 {date} 日报
        </Button>

        <div className="atlas-reader__meta">
          <Chip variant="caption" color="soft">
            {item.platform}
          </Chip>
          <span>{item.author}</span>
          {pubTime && <span>· {pubTime}</span>}
          {score && (
            <Chip variant="caption" color="orange">
              AI 评分 {score}
            </Chip>
          )}
        </div>

        <div className="atlas-reader__links">
          {item.aihotUrl && (
            <a className="atlas-dock-btn" href={item.aihotUrl} target="_blank" rel="noreferrer">
              <RiExternalLinkLine className="size-3.5" aria-hidden />
              在 AIHOT 查看
            </a>
          )}
          <a className="atlas-dock-btn" href={item.url} target="_blank" rel="noreferrer">
            <RiExternalLinkLine className="size-3.5" aria-hidden />
            打开原文
          </a>
        </div>
      </header>

      <h1 className="atlas-reader__title">{item.title}</h1>
      {item.originalTitle && item.originalTitle !== item.title && (
        <p className="atlas-reader__orig-title">{item.originalTitle}</p>
      )}

      {/* 顶部合一卡：推荐理由 + 个人知识背景摘要与跨库印证 + 决策按钮组 */}
      <div className="atlas-reader__decision">
        <div className="atlas-reader__decision-head">
          <div className="flex flex-wrap items-center gap-2">
            <span className="atlas-reader__decision-label">
              <RiSparklingLine className="size-4" aria-hidden />
              个人知识摘要与入库决策
            </span>
            {analysis?.routedPartitions && analysis.routedPartitions.length > 0 && (
              <Chip variant="caption" color="soft">
                路由：{analysis.routedPartitions.join(' / ')}
                {analysis.scannedCards ? ` · ${analysis.scannedCards} 篇目录` : ''}
              </Chip>
            )}
          </div>
          <div className="atlas-reader__actions">
            {detail && (
              <Button
                size="small"
                variant="secondary"
                leadingIcon={RiRefreshLine}
                disabled={analyzing || Boolean(decidingAction)}
                onClick={() => runAnalysis(true)}
              >
                {analyzing ? '分析中…' : '重新分析'}
              </Button>
            )}
            <Button
              size="small"
              variant="secondary"
              leadingIcon={RiCloseLine}
              disabled={Boolean(decidingAction)}
              onClick={() => void decide('dismiss')}
            >
              忽略
            </Button>
            <Button
              size="small"
              variant="secondary"
              leadingIcon={RiBookmarkLine}
              disabled={Boolean(decidingAction)}
              onClick={() => void decide('later')}
            >
              稍后
            </Button>
            <Button
              size="small"
              variant="primary"
              leadingIcon={RiCheckLine}
              disabled={Boolean(decidingAction) || !detail}
              onClick={() => void decide('ingest')}
            >
              {decidingAction === 'ingest' ? '按规范精编入库中…' : '收入知识库'}
            </Button>
          </div>
        </div>

        {(detail?.recommendReason || item.recommendReason) && (
          <p className="atlas-reader__reason">
            <strong>推荐理由：</strong>
            {detail?.recommendReason || item.recommendReason}
          </p>
        )}

        {analysis ? (
          <div className="atlas-reader__analysis">
            {analysis.summary ? (
              <p className="atlas-reader__summary">{analysis.summary}</p>
            ) : analysis.degraded ? (
              <p className="atlas-reader__muted">
                模型分析暂未返回（{analysis.errorReason || '请稍后点右上角「重新分析」'}）
                {analysis.relations.length > 0 ? ' · 下方已为你保留本地分区目录命中的关联笔记：' : ''}
              </p>
            ) : null}

            {analysis.relations.length > 0 ? (
              <ul className="atlas-reader__relations">
                {analysis.relations.map((r, i) => {
                  const rm = REL_META[r.relation] ?? REL_META.extends
                  return (
                    <li key={i} className="atlas-reader__rel-row">
                      <Chip variant="caption" color={rm.color}>
                        {rm.label}
                      </Chip>
                      {r.relPath ? (
                        <button
                          type="button"
                          className="atlas-inline-chip is-link"
                          onClick={() => onOpenDoc(r.relPath!)}
                        >
                          <RiLinksLine className="size-3" aria-hidden />
                          {r.title}
                        </button>
                      ) : (
                        <span className="text-[12.5px] font-medium text-[var(--atlas-ink)]">{r.title}</span>
                      )}
                      <span className="atlas-reader__rel-reason">{r.reason}</span>
                    </li>
                  )
                })}
              </ul>
            ) : !analysis.degraded ? (
              <p className="atlas-reader__muted">
                在当前路由分区的目录中未发现强关联旧笔记，属于值得关注的新视角。
              </p>
            ) : null}
          </div>
        ) : (
          <p className="atlas-reader__muted">
            {analysisError
              ? `个人知识库联动分析失败：${analysisError}（可点右上角「重新分析」重试）`
              : analyzing
                ? '正在按分区目录速览路由并结合你的知识库生成摘要…'
                : '等待正文就绪后自动启动分区目录联动…'}
          </p>
        )}
      </div>

      {error && (
        <p className="dsh-llm-wiki__ask-error" role="alert">
          {error}
        </p>
      )}
      {!detail && !error && <p className="atlas-reader__muted">正在读取文章结构与正文…</p>}

      {detail && (
        <div className={`atlas-reader__layout${detail.toc.length ? '' : ' no-toc'}`}>
          {detail.toc.length > 0 && (
            <nav aria-label="本文目录" className="atlas-reader__toc">
              <strong className="atlas-reader__toc-title">本文目录</strong>
              {detail.toc.map((entry, idx) => (
                <button
                  key={entry.id}
                  type="button"
                  className={`atlas-reader__toc-btn${activeHeading === entry.id ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveHeading(entry.id)
                    const headings = bodyRef.current?.querySelectorAll('h1,h2,h3,h4')
                    const target =
                      Array.from(headings || []).find((h) => h.textContent?.trim() === entry.title) ||
                      headings?.[idx]
                    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  {entry.title}
                </button>
              ))}
            </nav>
          )}

          <div className="atlas-reader__body" ref={bodyRef}>
            <div className="atlas-reader__guide-box">
              <span className="atlas-reader__guide-label">
                <RiFileTextLine className="size-3.5" aria-hidden />
                AI 导读
              </span>
              <p>{detail.aiGuide || item.aiGuide || item.summary}</p>
            </div>

            {detail.hasFullBody ? (
              <>
                <div className="atlas-reader__lang-bar">
                  <ButtonGroup size="small" aria-label="切换正文语言">
                    <ButtonGroupItem
                      size="small"
                      selected={language === 'zh'}
                      onClick={() => setLanguage('zh')}
                    >
                      中文译文
                    </ButtonGroupItem>
                    <ButtonGroupItem
                      size="small"
                      selected={language === 'original'}
                      onClick={() => setLanguage('original')}
                    >
                      英文原文
                    </ButtonGroupItem>
                  </ButtonGroup>
                </div>
                {body ? (
                  <div className="atlas-reader__markdown">
                    <Markdown content={body} context={{ resolveWiki: () => null, onOpenDoc }} />
                  </div>
                ) : (
                  <p className="atlas-reader__muted">当前语言版本暂不可用，请切换另一版本或点击上方打开原文。</p>
                )}
              </>
            ) : (
              <div className="atlas-reader__external-note">
                <p>
                  {item.platform === '微信公众号'
                    ? '微信公众号文章受版权保护，站内仅展示公开 AI 导读与推荐理由；可点下方按钮直达微信阅读完整正文。'
                    : '该来源暂未提供站内全文，可前往原链接完整阅读。'}
                </p>
                <a className="atlas-dock-btn" href={item.url} target="_blank" rel="noreferrer">
                  <RiExternalLinkLine className="size-3.5" aria-hidden />
                  {item.platform === '微信公众号' ? '打开微信原文' : '打开原文链接'}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
