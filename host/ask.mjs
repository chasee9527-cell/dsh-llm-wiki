/**
 * Inline streaming Q&A and Feynman self-test powered by DSH host's default model.
 *
 * Strictly grounded in the selected document/passage: refuses to hallucinate
 * facts not present in the note, and adapts persona via `settings.assistantRole`.
 */
import { DEFAULT_ASSISTANT_ROLE } from './config.mjs'

function buildSystemPrompt(assistantRole) {
  const role = String(assistantRole || DEFAULT_ASSISTANT_ROLE).trim()
  return [
    `你是个人 Markdown 知识库的阅读与学习伙伴，角色定位：${role}。`,
    '只依据【文档】【选中】【上下文】里出现的内容作答；文档没写到的事实就直说「文档里没提」，不要编造。',
    '回答简洁克制、去 AI 套话：先给核心结论再给依据，默认控制在 220 字以内；列点时最多 4 条。',
  ].join('\n')
}

function contextBlock(input) {
  return [
    input.card ? `【文档】${input.card}` : '',
    input.docPath ? `【路径】${input.docPath}` : '',
    input.question ? `【主题】${input.question}` : '',
    input.text ? `【选中】${input.text}` : '',
    input.context && input.context !== input.text ? `【上下文】${input.context}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

function historyBlock(history) {
  if (!Array.isArray(history) || !history.length) return ''
  const lines = ['【之前的问答】']
  for (const turn of history.slice(-4)) {
    if (turn?.question) lines.push(`问：${turn.question}`)
    if (turn?.answer) lines.push(`答：${turn.answer}`)
  }
  return lines.join('\n')
}

function buildPrompt(input) {
  const parts = [contextBlock(input)]
  const past = historyBlock(input.history)
  if (past) parts.push(past)
  const question = String(input.ask ?? '').trim()
  parts.push(question || '用通俗简洁的话解释这段内容的核心观点与适用边界。')
  return parts.join('\n\n')
}

export function createAskHandler(ctx, settings = {}) {
  const systemPrompt = buildSystemPrompt(settings.assistantRole)

  return async function handleAsk(req, res, input) {
    const send = (payload) => {
      if (!res.writableEnded) res.write(JSON.stringify(payload) + '\n')
    }

    const llm = typeof ctx.get === 'function' ? ctx.get('llm') : undefined
    const model = typeof ctx.get === 'function' ? ctx.get('agentDefaultModel') : undefined
    if (!llm || !model) {
      send({ type: 'error', message: '宿主没有可用的模型服务' })
      res.end()
      return
    }

    let selection
    try {
      selection = model.currentSelection()
    } catch {
      selection = undefined
    }
    if (!selection?.provider || !selection?.model) {
      send({ type: 'error', message: '没有配置默认模型' })
      res.end()
      return
    }

    res.writeHead(200, {
      'content-type': 'application/x-ndjson; charset=utf-8',
      'cache-control': 'no-store',
      connection: 'keep-alive',
    })

    const controller = new AbortController()
    res.on('close', () => {
      if (!res.writableEnded) controller.abort()
    })

    try {
      const stream = llm.stream({
        provider: selection.provider,
        model: selection.model,
        system: systemPrompt,
        messages: [{ role: 'user', content: [{ type: 'text', text: buildPrompt(input) }] }],
        maxTokens: 900,
        signal: controller.signal,
      })

      for await (const chunk of stream) {
        if (chunk.type === 'text-delta') {
          send({ type: 'delta', text: chunk.text })
        } else if (chunk.type === 'finish') {
          const reason = chunk.reason
          if (reason.kind === 'error' || reason.kind === 'aborted') {
            send({ type: 'error', message: reason.failure?.message ?? '生成中断' })
          }
        }
      }

      send({ type: 'done' })
    } catch (error) {
      if (!controller.signal.aborted) {
        send({ type: 'error', message: error instanceof Error ? error.message : String(error) })
      }
    } finally {
      if (!res.writableEnded) res.end()
    }
  }
}
