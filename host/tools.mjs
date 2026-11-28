/**
 * Native DSH Agent tools (4 tools):
 *   vault_search / vault_read / vault_stats / vault_update_digest
 *
 * Uses plain ToolDefinition objects (no host-internal package imports)
 * so linked plugins stay portable across DSH versions.
 */
import { DIGEST_LABELS, getStats, updateDigestStatus } from './digest.mjs'
import { DIGEST_STATUSES, listDocs, readDoc } from './vault.mjs'

const VAULT_LIMIT = 10
const VAULT_MAX_LIMIT = 30
const VAULT_DOC_CHARS = 8000
const STATS_AUTHOR_ROWS = 5

function truncate(text, max = 120) {
  const value = String(text ?? '').trim()
  return value.length > max ? `${value.slice(0, max)}…` : value
}

function vaultLocation(line) {
  return `- ${line.relPath} · ${line.title}${line.platform ? ` · ${line.platform}` : ''}${
    line.author ? ` · ${line.author}` : ''
  }${line.date ? ` · ${line.date}` : ''}`
}

function createVaultSearchTool(settings) {
  return {
    name: 'vault_search',
    description:
      '在本地 Markdown 知识库里检索笔记。支持按目录分区、平台、消化状态或关键词过滤，返回 relPath 供 vault_read 读取全文。',
    parameters: {
      type: 'object',
      properties: {
        query: { type: 'string', description: '搜索词；留空则仅按过滤条件列出（最多 30 条）。' },
        section: { type: 'string', description: '可选，限定目录前缀，例如 "10_Sources"、"20_Wiki" 或任意文件夹名。' },
        platform: { type: 'string', description: '可选，按平台过滤，例如 "GitHub"、"Blog"、"微信公众号"。' },
        status: {
          type: 'string',
          enum: ['ingested', 'linked', 'practiced', 'none'],
          description: '可选，按消化状态过滤：ingested 待消化 / linked 已关联 / practiced 已实战 / none 未标注。',
        },
        limit: { type: 'integer', description: `返回条数，默认 ${VAULT_LIMIT}，上限 ${VAULT_MAX_LIMIT}。` },
      },
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          query: { type: 'string' },
          total: { type: 'integer' },
          results: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                relPath: { type: 'string' },
                title: { type: 'string' },
                platform: { type: 'string' },
                author: { type: 'string' },
                date: { type: 'string' },
                digestStatus: { type: 'string' },
                excerpt: { type: 'string' },
              },
            },
          },
        },
      },
      render(args, value) {
        if (!value || !value.results?.length) {
          return [{ type: 'text', text: `知识库里没有匹配「${args?.query ?? ''}」的文档。` }]
        }
        const lines = [
          `命中 ${value.total} 篇，显示 ${value.results.length} 篇：`,
          ...value.results.map(
            (line) =>
              `${vaultLocation(line)}${line.digestStatus ? ` · ${DIGEST_LABELS[line.digestStatus]}` : ''} — ${line.excerpt}`,
          ),
        ]
        return [{ type: 'text', text: lines.join('\n') }]
      },
    },
    async execute(args) {
      const input = args && typeof args === 'object' ? args : {}
      const limit = Number.isInteger(input.limit)
        ? Math.min(Math.max(input.limit, 1), VAULT_MAX_LIMIT)
        : VAULT_LIMIT
      const { items, total } = await listDocs({
        vaultRoot: settings.vaultRoot,
        preset: settings.preset,
        paths: settings.paths,
        q: typeof input.query === 'string' ? input.query : '',
        section: typeof input.section === 'string' ? input.section : undefined,
        platform: typeof input.platform === 'string' ? input.platform : undefined,
        status: typeof input.status === 'string' ? input.status : undefined,
      })
      return {
        query: typeof input.query === 'string' ? input.query : '',
        total,
        results: items.slice(0, limit).map((line) => ({
          relPath: line.relPath,
          title: line.title,
          platform: line.platform,
          author: line.author,
          date: line.date,
          digestStatus: line.digestStatus,
          excerpt: truncate(line.excerpt, 120),
        })),
      }
    },
  }
}

function createVaultReadTool(settings) {
  return {
    name: 'vault_read',
    description: `按相对路径读取本地知识库单篇 Markdown 文档（含 YAML 元数据、双链与反链）。超过 ${VAULT_DOC_CHARS} 字自动截断。`,
    parameters: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '知识库内相对路径（来自 vault_search 的 relPath）。' },
      },
      required: ['path'],
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          relPath: { type: 'string' },
          title: { type: 'string' },
          content: { type: 'string' },
          truncated: { type: 'boolean' },
          backlinks: { type: 'array', items: { type: 'string' } },
        },
      },
      render(args, value) {
        if (!value) return [{ type: 'text', text: `没有找到「${args?.path ?? ''}」。` }]
        const frontmatter = Object.entries(value.frontmatter ?? {})
          .filter(([, v]) => (Array.isArray(v) ? v.length : v))
          .map(([key, v]) => `${key}: ${Array.isArray(v) ? v.join('、') : v}`)
        const lines = [`# ${value.title}（${value.relPath}）`]
        if (frontmatter.length) lines.push('', ...frontmatter)
        lines.push('', value.content || '（正文为空）')
        if (value.truncated) lines.push('', `（正文过长，已截断到 ${VAULT_DOC_CHARS} 字）`)
        if (value.backlinks?.length) lines.push('', `反向链接：${value.backlinks.join('、')}`)
        return [{ type: 'text', text: lines.join('\n') }]
      },
    },
    async execute(args) {
      const input = args && typeof args === 'object' ? args : {}
      const relPath = typeof input.path === 'string' ? input.path.trim() : ''
      if (!relPath) throw new Error('path 不能为空')
      const doc = await readDoc({
        vaultRoot: settings.vaultRoot,
        preset: settings.preset,
        paths: settings.paths,
        relPath,
      })
      const content = doc.content.trim()
      return {
        relPath: doc.relPath,
        title: doc.title,
        frontmatter: doc.frontmatter,
        content: content.slice(0, VAULT_DOC_CHARS),
        truncated: content.length > VAULT_DOC_CHARS,
        backlinks: doc.backlinks.map((link) => link.relPath),
      }
    },
  }
}

function createVaultStatsTool(settings) {
  return {
    name: 'vault_stats',
    description: '获取本地知识库实时统计快照：活跃笔记数、收件箱待办、外部收录与消化转化率、信息源平台分布与高产作者排行。',
    parameters: { type: 'object', properties: {} },
    output: {
      schema: {
        type: 'object',
        properties: {
          kpi: { type: 'object' },
          byPlatform: { type: 'array', items: { type: 'object' } },
          byAuthor: { type: 'array', items: { type: 'object' } },
        },
      },
      render(args, value) {
        if (!value) return [{ type: 'text', text: '统计不可用。' }]
        const kpi = value.kpi ?? {}
        const lines = [
          `知识库模式：${kpi.mode ?? 'auto'}；共 ${kpi.docCount} 篇，活跃 ${kpi.activeNotes} 篇；收件箱待处理 ${kpi.inboxPending} 篇。`,
          `外部收录 ${kpi.collected} 篇，待消化 ${kpi.backlog} 篇，已消化 ${kpi.digested} 篇（转化率 ${kpi.digestionRate}%）。`,
        ]
        if (value.byPlatform?.length) {
          lines.push(
            `平台分布：${value.byPlatform.map((row) => `${row.platform} ${row.count}（${row.share}%）`).join('，')}`,
          )
        }
        if (value.byAuthor?.length) {
          lines.push(
            `作者排行：${value.byAuthor
              .slice(0, STATS_AUTHOR_ROWS)
              .map((row) => `${row.author} ${row.count} 篇`)
              .join('，')}`,
          )
        }
        return [{ type: 'text', text: lines.join('\n') }]
      },
    },
    async execute() {
      const stats = await getStats({
        vaultRoot: settings.vaultRoot,
        preset: settings.preset,
        paths: settings.paths,
        telemetryFile: settings.telemetryFile,
      })
      return { kpi: stats.kpi, byPlatform: stats.byPlatform, byAuthor: stats.byAuthor }
    },
  }
}

function createVaultDigestTool(settings) {
  return {
    name: 'vault_update_digest',
    description:
      '原子更新某篇笔记的 YAML digest_status 字段，并在存在收录看板时同步状态图标（保留正文与其余 YAML 字段）。写操作，仅在用户明确要求时调用。',
    parameters: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '知识库内相对路径（来自 vault_search 的 relPath）。' },
        status: {
          type: 'string',
          enum: DIGEST_STATUSES,
          description: 'ingested 已收录（待消化）/ linked 已关联 / practiced 已实战。',
        },
      },
      required: ['path', 'status'],
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          relPath: { type: 'string' },
          status: { type: 'string' },
          updatedBoard: { type: 'boolean' },
        },
      },
      render(args, value) {
        if (!value) return [{ type: 'text', text: '写回失败。' }]
        const board = value.updatedBoard ? '已同步收录看板' : '已原子写回文档 YAML'
        return [
          {
            type: 'text',
            text: `已将 ${value.relPath} 标记为 ${DIGEST_LABELS[value.status] ?? value.status}（${board}）。`,
          },
        ]
      },
    },
    async execute(args) {
      const input = args && typeof args === 'object' ? args : {}
      const relPath = typeof input.path === 'string' ? input.path.trim() : ''
      if (!relPath) throw new Error('path 不能为空')
      const result = await updateDigestStatus({
        vaultRoot: settings.vaultRoot,
        preset: settings.preset,
        paths: settings.paths,
        relPath,
        status: typeof input.status === 'string' ? input.status.trim() : '',
      })
      return { relPath: result.relPath, status: result.status, updatedBoard: result.updatedBoard }
    },
  }
}

export function registerVaultTools(ctx, settings) {
  const tools = typeof ctx.get === 'function' ? ctx.get('tools') : undefined
  if (!tools) return () => {}

  const disposers = [
    tools.register(createVaultSearchTool(settings)),
    tools.register(createVaultReadTool(settings)),
    tools.register(createVaultStatsTool(settings)),
    tools.register(createVaultDigestTool(settings)),
  ]

  return () => {
    for (const dispose of disposers.reverse()) {
      try {
        dispose()
      } catch {
        // ignore dispose errors
      }
    }
  }
}
