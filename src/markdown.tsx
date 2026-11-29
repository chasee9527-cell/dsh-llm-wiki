import { safeMarkdownUrl } from './url-safety.mjs'
import React from 'react'
import { RiCheckLine, RiFileCopyLine } from '@remixicon/react'

/**
 * 知识库正文与雷达精读页共用的轻量 Markdown 渲染器。
 *
 * 支持：标题 / 段落 / 图片（块级与行内）/ 带语言标签与一键复制的代码块 /
 * 表格 / 引用 / 有序与无序列表 / 任务清单 / 双链 / 链接 / 加粗 / 删除线 / 行内代码。
 */
export type MarkdownContext = {
  /** `[[目标]]` → 相对路径；找不到返回 null（渲染成不可点的标记）。 */
  resolveWiki: (target: string) => string | null
  onOpenDoc: (relPath: string) => void
}

function copyTextFallback(text: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => copyViaTextarea(text))
  }
  copyViaTextarea(text)
  return Promise.resolve()
}

function copyViaTextarea(text: string) {
  if (typeof document === 'undefined') return
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try {
    document.execCommand('copy')
  } catch {
    // 忽略沙盒剪贴板限制
  }
  document.body.removeChild(ta)
}

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = React.useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  function handleCopy() {
    void copyTextFallback(code).then(() => {
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 1800)
    })
  }

  return (
    <div className="dsh-llm-wiki__md-codeblock">
      <div className="dsh-llm-wiki__md-codehead">
        <span className="dsh-llm-wiki__md-codelang">{language || '代码'}</span>
        <button
          type="button"
          className={`dsh-llm-wiki__md-copy${copied ? ' is-copied' : ''}`}
          aria-label="复制代码"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <RiCheckLine className="size-3.5" aria-hidden />
              <span>已复制</span>
            </>
          ) : (
            <>
              <RiFileCopyLine className="size-3.5" aria-hidden />
              <span>复制</span>
            </>
          )}
        </button>
      </div>
      <pre className="dsh-llm-wiki__md-pre" data-lang={language || undefined}>
        <code>{code}</code>
      </pre>
    </div>
  )
}

const INLINE =
  /(!\[[^\]]*\]\([^)\s]+\)|\[\[[^\]]+\]\]|\[[^\]]*\]\([^)\s]+\)|`[^`]+`|\*\*[^*]+\*\*|~~[^~]+~~|https?:\/\/[^\s)<>]+)/g

function renderInline(text: string, ctx: MarkdownContext, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  let cursor = 0
  let index = 0

  for (const match of text.matchAll(INLINE)) {
    const token = match[0]
    const at = match.index ?? 0
    if (at > cursor) nodes.push(text.slice(cursor, at))

    const key = `${keyPrefix}-${index++}`

    if (token.startsWith('![')) {
      const img = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(token)
      if (!img || !safeMarkdownUrl(img[2], true)) {
        nodes.push(token)
      } else {
        nodes.push(
          <a key={key} href={img[2]} target="_blank" rel="noreferrer" className="dsh-llm-wiki__md-img-link">
            <img
              src={img[2]}
              alt={img[1]}
              className="dsh-llm-wiki__md-img"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </a>,
        )
      }
    } else if (token.startsWith('[[')) {
      const inner = token.slice(2, -2)
      const [rawTarget, rawAlias] = inner.split('|')
      const target = rawTarget.trim()
      const label = (rawAlias ?? rawTarget).trim()
      const rel = ctx.resolveWiki(target)
      nodes.push(
        rel ? (
          <button
            key={key}
            type="button"
            className="dsh-llm-wiki__wikilink"
            title={`打开：${target}`}
            onClick={() => ctx.onOpenDoc(rel)}
          >
            {label}
          </button>
        ) : (
          <span key={key} className="dsh-llm-wiki__wikilink is-missing" title={`未找到：${target}`}>
            {label}
          </span>
        ),
      )
    } else if (token.startsWith('[')) {
      const link = /^\[([^\]]*)\]\(([^)\s]+)\)$/.exec(token)
      if (!link || !safeMarkdownUrl(link[2])) {
        nodes.push(token)
      } else {
        nodes.push(
          <a key={key} className="dsh-llm-wiki__md-link" href={link[2]} target="_blank" rel="noreferrer">
            {link[1] || link[2]}
          </a>,
        )
      }
    } else if (token.startsWith('`')) {
      nodes.push(
        <code key={key} className="dsh-llm-wiki__md-code">
          {token.slice(1, -1)}
        </code>,
      )
    } else if (token.startsWith('**')) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('~~')) {
      nodes.push(<del key={key}>{token.slice(2, -2)}</del>)
    } else {
      nodes.push(
        <a key={key} className="dsh-llm-wiki__md-link" href={token} target="_blank" rel="noreferrer">
          {token}
        </a>,
      )
    }

    cursor = at + token.length
  }

  if (cursor < text.length) nodes.push(text.slice(cursor))
  return nodes
}

/** 表格行按未转义的 `|` 切分；`\|` 是单元格里转义过的竖线。 */
function splitRow(line: string): string[] {
  const body = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  return body.split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, '|'))
}

function isTableSeparator(line: string): boolean {
  return /^\|?[\s:|-]+\|[\s:|-]*$/.test(line.trim()) && line.includes('-')
}

const STANDALONE_IMAGE = /^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/
const BLOCK_START = /^(#{1,4}\s|```|>\s?|\s*[-*+]\s|\s*\d+\.\s|\||\s*!\[[^\]]*\]\([^)\s]+\)\s*$|-{3,}\s*$|\*{3,}\s*$|_{3,}\s*$)/

export function Markdown({
  content,
  context,
  className,
}: {
  content: string
  context: MarkdownContext
  className?: string
}) {
  const lines = React.useMemo(() => content.replace(/\r\n/g, '\n').split('\n'), [content])

  const blocks = React.useMemo(() => {
    const out: React.ReactNode[] = []
    let i = 0
    let serial = 0

    const push = (node: React.ReactNode) => {
      out.push(<React.Fragment key={`b${serial++}`}>{node}</React.Fragment>)
    }

    while (i < lines.length) {
      const line = lines[i]

      if (!line.trim()) {
        i += 1
        continue
      }

      // 独立图片块
      const imgMatch = STANDALONE_IMAGE.exec(line)
      if (imgMatch) {
        const [, alt, src] = imgMatch
        push(
          <figure className="dsh-llm-wiki__md-figure">
            <a href={src} target="_blank" rel="noreferrer" className="dsh-llm-wiki__md-img-link" title="点击查看原图">
              <img
                src={src}
                alt={alt}
                className="dsh-llm-wiki__md-img"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </a>
            {alt && <figcaption className="dsh-llm-wiki__md-figcaption">{alt}</figcaption>}
          </figure>,
        )
        i += 1
        continue
      }

      // 代码块（带语言标题栏与一键复制）
      if (line.trimStart().startsWith('```')) {
        const language = line.trim().slice(3).trim()
        const code: string[] = []
        i += 1
        while (i < lines.length && !lines[i].trimStart().startsWith('```')) {
          code.push(lines[i])
          i += 1
        }
        i += 1
        push(<CodeBlock code={code.join('\n')} language={language || undefined} />)
        continue
      }

      // 标题
      const heading = /^(#{1,4})\s+(.*)$/.exec(line)
      if (heading) {
        const level = heading[1].length
        const Tag = (`h${level}` as unknown) as 'h1'
        push(<Tag className={`dsh-llm-wiki__md-h is-h${level}`}>{renderInline(heading[2], context, `h${serial}`)}</Tag>)
        i += 1
        continue
      }

      // 分隔线
      if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
        push(<hr className="dsh-llm-wiki__md-hr" />)
        i += 1
        continue
      }

      // 表格：首行 + 分隔行
      if (line.trim().startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        const header = splitRow(line)
        i += 2
        const rows: string[][] = []
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(splitRow(lines[i]))
          i += 1
        }
        push(
          <div className="dsh-llm-wiki__md-table-wrap">
            <table className="dsh-llm-wiki__md-table">
              <thead>
                <tr>
                  {header.map((cell, cellIndex) => (
                    <th key={cellIndex}>{renderInline(cell, context, `th${serial}-${cellIndex}`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{renderInline(cell, context, `td${serial}-${rowIndex}-${cellIndex}`)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        )
        continue
      }

      // 引用
      if (line.trimStart().startsWith('>')) {
        const quote: string[] = []
        while (i < lines.length && lines[i].trimStart().startsWith('>')) {
          quote.push(lines[i].replace(/^\s*>\s?/, ''))
          i += 1
        }
        push(
          <blockquote className="dsh-llm-wiki__md-quote">
            {renderInline(quote.join(' '), context, `q${serial}`)}
          </blockquote>,
        )
        continue
      }

      // 无序列表
      if (/^\s*[-*+]\s+/.test(line)) {
        const items: Array<{ text: string; box: boolean; checked: boolean }> = []
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          const raw = lines[i].replace(/^\s*[-*+]\s+/, '')
          const box = /^\[( |x|X)\]\s+/.exec(raw)
          items.push({
            text: box ? raw.slice(box[0].length) : raw,
            box: Boolean(box),
            checked: box ? box[1].toLowerCase() === 'x' : false,
          })
          i += 1
        }
        push(
          <ul className="dsh-llm-wiki__md-list">
            {items.map((item, itemIndex) => (
              <li key={itemIndex} className={item.box ? 'is-task' : undefined}>
                {item.box && (
                  <span className={`dsh-llm-wiki__md-check${item.checked ? ' is-checked' : ''}`} aria-hidden="true">
                    {item.checked ? '✓' : ''}
                  </span>
                )}
                {renderInline(item.text, context, `li${serial}-${itemIndex}`)}
              </li>
            ))}
          </ul>,
        )
        continue
      }

      // 有序列表
      if (/^\s*\d+\.\s+/.test(line)) {
        const items: string[] = []
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*\d+\.\s+/, ''))
          i += 1
        }
        push(
          <ol className="dsh-llm-wiki__md-list is-ordered">
            {items.map((item, itemIndex) => (
              <li key={itemIndex}>{renderInline(item, context, `ol${serial}-${itemIndex}`)}</li>
            ))}
          </ol>,
        )
        continue
      }

      // 段落：吃到空行或下一个块起点
      const paragraph: string[] = [line]
      i += 1
      while (i < lines.length && lines[i].trim() && !BLOCK_START.test(lines[i])) {
        paragraph.push(lines[i])
        i += 1
      }
      push(<p className="dsh-llm-wiki__md-p">{renderInline(paragraph.join(' '), context, `p${serial}`)}</p>)
    }

    return out
  }, [lines, context])

  return <div className={`dsh-llm-wiki__markdown${className ? ` ${className}` : ''}`}>{blocks}</div>
}
