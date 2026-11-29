/**
 * DSH Host entry for `dsh-llm-wiki`:
 * Local Markdown knowledge learning & curation portal (Karpathy LLM Wiki + AIHOT Radar).
 *
 * Single prefix route `/api/llm-wiki`:
 *   GET  /ping               Health check & active mode/config
 *   POST /ask                Inline streaming Q&A / Feynman quiz (NDJSON)
 *   GET  /vault/tree         Vault directory tree & section counts
 *   GET  /vault/list         Filtered document list
 *   GET  /vault/doc          Single document body + frontmatter + links/backlinks
 *   GET  /vault/stats        Real-time vault analytics + Ebbinghaus memory overview
 *   GET  /vault/feed         Calm recall & unread discovery feed
 *   GET  /vault/telemetry    Reading telemetry snapshot
 *   POST /vault/telemetry    Record calm reading session
 *   POST /vault/digest       Atomically update digest_status (+ optional board sync)
 *   POST /vault/refresh      Force rescan vault index
 *   GET  /radar              Signal radar queue & daily ticker
 *   GET  /radar/item         Fetch/hydrate single radar article detail
 *   POST /radar/analyze      On-demand cross-vault semantic relation analysis
 *   POST /radar/patrol       Trigger radar curation patrol
 *   PUT  /radar/sources      Update radar sources & schedule
 *   POST /radar/decide       Decide item: ingest (6-section distill) | later | dismiss
 *
 * Also registers 4 native Agent tools:
 *   vault_search / vault_read / vault_stats / vault_update_digest
 */
import { resolveConfig } from './host/config.mjs'
import { createAskHandler } from './host/ask.mjs'
import { registerVaultTools } from './host/tools.mjs'
import { getFeed, getStats, updateDigestStatus } from './host/digest.mjs'
import { getTree, listDocs, readDoc, refreshVault } from './host/vault.mjs'
import { readTelemetry, recordReadingSession } from './host/telemetry.mjs'
import {
  analyzeRadarItem,
  decideRadarItem,
  getRadar,
  getRadarItem,
  runRadarPatrol,
  saveRadarSources,
  startRadarScheduler,
} from './host/radar.mjs'

const ROUTE_PREFIX = '/api/llm-wiki'
const PLUGIN_ID = 'dsh-llm-wiki'
const PLUGIN_VERSION = '1.0.0'
const MAX_BODY_BYTES = 64 * 1024

const ROUTES = [
  'GET /api/llm-wiki/ping',
  'POST /api/llm-wiki/ask',
  'GET /api/llm-wiki/vault/tree',
  'GET /api/llm-wiki/vault/list',
  'GET /api/llm-wiki/vault/doc',
  'GET /api/llm-wiki/vault/stats',
  'GET /api/llm-wiki/vault/feed',
  'GET /api/llm-wiki/vault/telemetry',
  'POST /api/llm-wiki/vault/telemetry',
  'POST /api/llm-wiki/vault/digest',
  'POST /api/llm-wiki/vault/refresh',
  'GET /api/llm-wiki/radar',
  'GET /api/llm-wiki/radar/item',
  'POST /api/llm-wiki/radar/analyze',
  'POST /api/llm-wiki/radar/patrol',
  'PUT /api/llm-wiki/radar/sources',
  'POST /api/llm-wiki/radar/decide',
]

export const inject = ['webServer']

function sendJson(res, status, body, extraHeaders = {}) {
  const text = JSON.stringify(body)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'content-length': Buffer.byteLength(text),
    ...extraHeaders,
  })
  res.end(text)
}

function methodNotAllowed(res, allowed) {
  sendJson(res, 405, { ok: false, error: 'method-not-allowed', allowed }, { allow: allowed.join(', ') })
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0

    const fail = (status, message) => {
      const error = new Error(message)
      error.status = status
      reject(error)
    }

    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        fail(413, `请求体超过 ${MAX_BODY_BYTES} 字节`)
        req.destroy()
        return
      }
      chunks.push(chunk)
    })

    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8')
      if (!text.trim()) return resolve({})
      try {
        resolve(JSON.parse(text))
      } catch {
        fail(400, '请求体不是合法 JSON')
      }
    })

    req.on('error', (error) => reject(error))
  })
}

function param(url, name) {
  const value = url.searchParams.get(name)
  if (value === null) return undefined
  const trimmed = value.trim()
  return trimmed ? trimmed : undefined
}

export function apply(ctx, config = {}) {
  const log = typeof ctx.logger === 'function' ? ctx.logger('dsh-llm-wiki') : console
  const warn = (message) => {
    if (typeof log.warn === 'function') log.warn(message)
    else console.warn(message)
  }

  const settings = resolveConfig(config, warn)
  const startedAt = new Date().toISOString()
  const handleAsk = createAskHandler(ctx, settings)

  function origin() {
    try {
      return ctx.webServer.getOrigin()
    } catch {
      return null
    }
  }

  async function dispatch(req, res) {
    const url = new URL(req.url ?? '/', 'http://localhost')
    const path = url.pathname.replace(/\/+$/, '') || '/'
    const method = (req.method ?? 'GET').toUpperCase()
    const suffix = path === ROUTE_PREFIX ? '' : path.slice(ROUTE_PREFIX.length)

    if (suffix === '' || suffix === '/ping') {
      if (method !== 'GET') return methodNotAllowed(res, ['GET'])
      return sendJson(res, 200, {
        ok: true,
        pong: true,
        plugin: PLUGIN_ID,
        version: PLUGIN_VERSION,
        vaultRoot: settings.vaultRoot,
        usingDemoVault: settings.usingDemoVault,
        preset: settings.preset,
        startedAt,
        servedAt: new Date().toISOString(),
        origin: origin(),
        routes: ROUTES,
      })
    }

    if (suffix === '/ask') {
      if (method !== 'POST') return methodNotAllowed(res, ['POST'])
      const body = await readJsonBody(req)
      return handleAsk(req, res, body ?? {})
    }

    if (suffix === '/vault/tree') {
      if (method !== 'GET') return methodNotAllowed(res, ['GET'])
      return sendJson(res, 200, await getTree({ vaultRoot: settings.vaultRoot, preset: settings.preset, paths: settings.paths }))
    }

    if (suffix === '/vault/list') {
      if (method !== 'GET') return methodNotAllowed(res, ['GET'])
      return sendJson(
        res,
        200,
        await listDocs({
          vaultRoot: settings.vaultRoot,
          preset: settings.preset,
          paths: settings.paths,
          section: param(url, 'section'),
          platform: param(url, 'platform'),
          author: param(url, 'author'),
          status: param(url, 'status'),
          q: param(url, 'q'),
        }),
      )
    }

    if (suffix === '/vault/doc') {
      if (method !== 'GET') return methodNotAllowed(res, ['GET'])
      return sendJson(
        res,
        200,
        await readDoc({
          vaultRoot: settings.vaultRoot,
          preset: settings.preset,
          paths: settings.paths,
          relPath: param(url, 'path') ?? '',
        }),
      )
    }

    if (suffix === '/vault/stats') {
      if (method !== 'GET') return methodNotAllowed(res, ['GET'])
      return sendJson(
        res,
        200,
        await getStats({
          vaultRoot: settings.vaultRoot,
          preset: settings.preset,
          paths: settings.paths,
          telemetryFile: settings.telemetryFile,
        }),
      )
    }

    if (suffix === '/vault/feed') {
      if (method !== 'GET') return methodNotAllowed(res, ['GET'])
      return sendJson(
        res,
        200,
        await getFeed({
          vaultRoot: settings.vaultRoot,
          preset: settings.preset,
          paths: settings.paths,
          telemetryFile: settings.telemetryFile,
          channel: param(url, 'channel') ?? 'all',
          seed: param(url, 'seed'),
        }),
      )
    }

    if (suffix === '/vault/telemetry') {
      if (method === 'GET') return sendJson(res, 200, await readTelemetry(settings.telemetryFile))
      if (method === 'POST') {
        const body = await readJsonBody(req)
        return sendJson(res, 200, await recordReadingSession(settings.telemetryFile, body ?? {}))
      }
      return methodNotAllowed(res, ['GET', 'POST'])
    }

    if (suffix === '/vault/digest') {
      if (method !== 'POST') return methodNotAllowed(res, ['POST'])
      const body = await readJsonBody(req)
      return sendJson(
        res,
        200,
        await updateDigestStatus({
          vaultRoot: settings.vaultRoot,
          preset: settings.preset,
          paths: settings.paths,
          relPath: body?.relPath,
          status: body?.status,
        }),
      )
    }

    if (suffix === '/vault/refresh') {
      if (method !== 'POST') return methodNotAllowed(res, ['POST'])
      return sendJson(res, 200, await refreshVault({ vaultRoot: settings.vaultRoot, preset: settings.preset, paths: settings.paths }))
    }

    if (suffix === '/radar') {
      if (method !== 'GET') return methodNotAllowed(res, ['GET'])
      return sendJson(res, 200, await getRadar({ radarFile: settings.radarFile, date: param(url, 'date') }))
    }

    if (suffix === '/radar/item') {
      if (method !== 'GET') return methodNotAllowed(res, ['GET'])
      return sendJson(res, 200, await getRadarItem({ ctx, radarFile: settings.radarFile, id: param(url, 'id'), date: param(url, 'date'), allowPrivateRadarUrls: settings.allowPrivateRadarUrls }))
    }

    if (suffix === '/radar/analyze') {
      if (method !== 'POST') return methodNotAllowed(res, ['POST'])
      const body = await readJsonBody(req)
      return sendJson(
        res,
        200,
        await analyzeRadarItem({
          ctx,
          vaultRoot: settings.vaultRoot,
          preset: settings.preset,
          paths: settings.paths,
          assistantRole: settings.assistantRole,
          allowPrivateRadarUrls: settings.allowPrivateRadarUrls,
          radarFile: settings.radarFile,
          id: body?.id,
          date: body?.date,
          force: Boolean(body?.force),
        }),
      )
    }

    if (suffix === '/radar/patrol') {
      if (method !== 'POST') return methodNotAllowed(res, ['POST'])
      return sendJson(
        res,
        200,
        await runRadarPatrol({
          ctx,
          vaultRoot: settings.vaultRoot,
          preset: settings.preset,
          paths: settings.paths,
          assistantRole: settings.assistantRole,
          allowPrivateRadarUrls: settings.allowPrivateRadarUrls,
          radarFile: settings.radarFile,
          manual: true,
        }),
      )
    }

    if (suffix === '/radar/sources') {
      if (method !== 'PUT') return methodNotAllowed(res, ['PUT'])
      const body = await readJsonBody(req)
      return sendJson(
        res,
        200,
        await saveRadarSources({
          radarFile: settings.radarFile,
          sources: body?.sources,
          schedule: body?.schedule,
        }),
      )
    }

    if (suffix === '/radar/decide') {
      if (method !== 'POST') return methodNotAllowed(res, ['POST'])
      const body = await readJsonBody(req)
      return sendJson(
        res,
        200,
        await decideRadarItem({
          ctx,
          vaultRoot: settings.vaultRoot,
          preset: settings.preset,
          paths: settings.paths,
          assistantRole: settings.assistantRole,
          allowPrivateRadarUrls: settings.allowPrivateRadarUrls,
          radarFile: settings.radarFile,
          id: body?.id,
          action: body?.action,
        }),
      )
    }

    return sendJson(res, 404, { ok: false, error: 'not-found', path, routes: ROUTES })
  }

  ctx.effect(() =>
    ctx.webServer.register({
      kind: 'prefix',
      path: ROUTE_PREFIX,
      async handler(req, res) {
        try {
          await dispatch(req, res)
        } catch (error) {
          const status = Number.isInteger(error?.status) ? error.status : 500
          const message = error instanceof Error ? error.message : String(error)
          if (status >= 500) warn(`${req.method} ${req.url} -> ${status}: ${message}`)
          if (!res.headersSent) {
            sendJson(res, status, {
              ok: false,
              error: status >= 500 ? 'internal-error' : 'bad-request',
              message,
              hint:
                status === 503
                  ? '检查 cordis.patch.yml 里的 vaultRoot 是否为存在且可读的绝对路径（留空则使用内置示例库）'
                  : undefined,
            })
          } else {
            res.end()
          }
        }
      },
    }),
  )

  ctx.effect(() => registerVaultTools(ctx, settings))
  ctx.effect(() => startRadarScheduler(ctx, settings, warn))
}
