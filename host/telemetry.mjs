/**
 * 无压深度阅读感知 + 艾宾浩斯遗忘曲线记忆状态引擎。
 *
 * 严格口径（只做温和回响，绝不修改 Obsidian .md 原文）：
 *  - < 20s   : 路过/误点，不记录
 *  - 20–59s  : 浅度翻阅 (skim)
 *  - >= 60s  : 深度精读 (deep)
 *  - 30 分钟同文档会话自动合并累加活跃时长（防重复刷次数，且允许短暂停顿后升级为深读）
 *
 * 艾宾浩斯记忆稳定性半衰期 S（天）：
 *  - unread  : 未曾有效阅读（不在遗忘曲线上，无压力）
 *  - anchored: 深度精读 >= 4 次（或 >= 3 次且累计 >= 8 分钟）→ 常读基石（稳固内化，不再衰减）
 *  - 浅览期  : S = 3 + 2 * min(skim - 1, 3) 天
 *  - 精读期  : deep=1 → ~7d, deep=2 → ~21d, deep=3 → ~55d（叠加浅览微幅巩固）
 *  - 鲜活度 R = exp(-daysSinceLastRead / S):
 *      R >= 0.65 → fresh   (记忆鲜活)
 *      R >= 0.30 → fading  (渐渐淡去 · 适合温故)
 *      R <  0.30 → dormant (久未重温)
 */
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

import { normalizeRelPath } from './vault.mjs'

export const SKIM_THRESHOLD_SEC = 20
export const DEEP_THRESHOLD_SEC = 60
const SESSION_MERGE_MS = 30 * 60 * 1000
const MAX_SESSIONS_PER_DOC = 24

const EMPTY_STORE = () => ({
  version: 1,
  updatedAt: new Date().toISOString(),
  docs: {},
})

let writeChain = Promise.resolve()

async function readStore(filePath) {
  if (!filePath) return EMPTY_STORE()
  try {
    const raw = await readFile(filePath, 'utf8')
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && parsed.docs && typeof parsed.docs === 'object') {
      return {
        version: 1,
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
        docs: parsed.docs,
      }
    }
  } catch {
    // 首次运行尚无 telemetry.json 属正常情况
  }
  return EMPTY_STORE()
}

async function saveStore(filePath, data) {
  await mkdir(dirname(filePath), { recursive: true })
  const temp = `${filePath}.${process.pid}.${Date.now()}.tmp`
  try {
    await writeFile(temp, JSON.stringify(data, null, 2) + '\n', 'utf8')
    await rename(temp, filePath)
  } catch (error) {
    await unlink(temp).catch(() => {})
    throw error
  }
}

/** 计算单篇文档当前的艾宾浩斯记忆状态（纯函数，完全透明可解释）。 */
export function computeMemoryState(entry, nowMs = Date.now()) {
  const skimCount = Number(entry?.skimCount ?? 0)
  const deepCount = Number(entry?.deepCount ?? 0)
  const totalActiveSec = Number(entry?.totalActiveSec ?? 0)
  const maxScrollPct = Number(entry?.maxScrollPct ?? 0)
  const lastReadAt = entry?.lastReadAt ?? null

  if ((skimCount === 0 && deepCount === 0) || !lastReadAt) {
    return {
      tier: 'unread',
      retention: null,
      stabilityDays: 0,
      daysSinceRead: null,
      skimCount,
      deepCount,
      totalActiveSec,
      maxScrollPct,
      lastReadAt: null,
    }
  }

  const lastMs = Date.parse(lastReadAt)
  const daysSinceRead = Number.isNaN(lastMs) ? 0 : Math.max(0, (nowMs - lastMs) / 86_400_000)

  // 常读基石：反复精读 4 次以上（或精读 3 次且沉浸 >= 8 分钟），进入长期内化记忆
  if (deepCount >= 4 || (deepCount >= 3 && totalActiveSec >= 480)) {
    return {
      tier: 'anchored',
      retention: 1,
      stabilityDays: 180,
      daysSinceRead: Math.round(daysSinceRead * 10) / 10,
      skimCount,
      deepCount,
      totalActiveSec,
      maxScrollPct,
      lastReadAt,
    }
  }

  let stabilityDays
  if (deepCount === 0) {
    stabilityDays = 3 + 2 * Math.min(Math.max(0, skimCount - 1), 3)
  } else if (deepCount === 1) {
    stabilityDays = 7 + Math.min(skimCount, 3) * 2
  } else if (deepCount === 2) {
    stabilityDays = 21 + Math.min(skimCount, 3) * 4
  } else {
    stabilityDays = 55 + Math.min(skimCount, 3) * 8
  }

  const retention = Math.max(0, Math.min(1, Math.exp(-daysSinceRead / stabilityDays)))
  const tier = retention >= 0.65 ? 'fresh' : retention >= 0.3 ? 'fading' : 'dormant'

  return {
    tier,
    retention: Math.round(retention * 100) / 100,
    stabilityDays,
    daysSinceRead: Math.round(daysSinceRead * 10) / 10,
    skimCount,
    deepCount,
    totalActiveSec,
    maxScrollPct,
    lastReadAt,
  }
}

function summarizeStore(store, nowMs = Date.now()) {
  const docs = {}
  const counts = { anchored: 0, fresh: 0, fading: 0, dormant: 0 }
  let deepDocsCount = 0
  let totalDeepSessions = 0
  let totalActiveSec = 0
  let weekActiveSec = 0
  const weekCutoff = nowMs - 7 * 86_400_000

  for (const [relPath, entry] of Object.entries(store.docs ?? {})) {
    const state = computeMemoryState(entry, nowMs)
    docs[relPath] = state
    if (state.tier !== 'unread') counts[state.tier] += 1
    if (state.deepCount > 0) deepDocsCount += 1
    totalDeepSessions += state.deepCount
    totalActiveSec += state.totalActiveSec
    for (const sess of entry?.recentSessions ?? []) {
      const ts = Date.parse(sess?.at ?? '')
      if (!Number.isNaN(ts) && ts >= weekCutoff) {
        weekActiveSec += Number(sess?.sec ?? 0)
      }
    }
  }

  return {
    updatedAt: store.updatedAt,
    thresholds: { skimSec: SKIM_THRESHOLD_SEC, deepSec: DEEP_THRESHOLD_SEC },
    summary: {
      trackedDocs: Object.keys(docs).length,
      deepDocsCount,
      totalDeepSessions,
      totalActiveSec,
      weekActiveSec,
      memoryCounts: counts,
    },
    docs,
  }
}

export async function readTelemetry(filePath) {
  const store = await readStore(filePath)
  return summarizeStore(store)
}

/**
 * 记录一次文档阅读心跳/会话结束。
 * 串行写入防止并发竞态；小于 20s 的单次会话（且无法与 30 分钟内会话合并达标）静默忽略。
 */
export function recordReadingSession(filePath, input = {}) {
  const task = writeChain.then(async () => {
    const relPath = normalizeRelPath(input.relPath)
    const activeSec = Math.max(0, Math.min(7200, Math.round(Number(input.activeSec ?? 0))))
    const maxScrollPct = Math.max(0, Math.min(100, Math.round(Number(input.maxScrollPct ?? 0))))
    const nowIso = new Date().toISOString()
    const nowMs = Date.now()

    const store = await readStore(filePath)
    const existing = store.docs[relPath] ?? {
      skimCount: 0,
      deepCount: 0,
      totalActiveSec: 0,
      maxScrollPct: 0,
      firstReadAt: null,
      lastReadAt: null,
      recentSessions: [],
    }

    const sessions = Array.isArray(existing.recentSessions) ? [...existing.recentSessions] : []
    const lastSess = sessions[0]
    const lastSessMs = lastSess ? Date.parse(lastSess.at ?? '') : NaN
    const canMerge = !Number.isNaN(lastSessMs) && nowMs - lastSessMs <= SESSION_MERGE_MS

    if (canMerge) {
      const prevTier = lastSess.tier
      const mergedSec = Math.min(7200, Number(lastSess.sec ?? 0) + activeSec)
      const nextTier = mergedSec >= DEEP_THRESHOLD_SEC ? 'deep' : mergedSec >= SKIM_THRESHOLD_SEC ? 'skim' : 'pass'

      if (nextTier === 'pass') {
        return { recorded: false, relPath, state: computeMemoryState(existing, nowMs) }
      }

      // 如果从浅览升级为深度精读，自动把计数从 skim 迁移为 deep
      if (prevTier === 'skim' && nextTier === 'deep') {
        existing.skimCount = Math.max(0, Number(existing.skimCount ?? 0) - 1)
        existing.deepCount = Number(existing.deepCount ?? 0) + 1
      } else if (prevTier === 'pass' && nextTier === 'skim') {
        existing.skimCount = Number(existing.skimCount ?? 0) + 1
      } else if (prevTier === 'pass' && nextTier === 'deep') {
        existing.deepCount = Number(existing.deepCount ?? 0) + 1
      }

      lastSess.sec = mergedSec
      lastSess.tier = nextTier
      lastSess.at = nowIso
      lastSess.scrollPct = Math.max(Number(lastSess.scrollPct ?? 0), maxScrollPct)
      existing.totalActiveSec = Number(existing.totalActiveSec ?? 0) + activeSec
      existing.maxScrollPct = Math.max(Number(existing.maxScrollPct ?? 0), maxScrollPct)
      existing.lastReadAt = nowIso
      existing.firstReadAt = existing.firstReadAt ?? nowIso
      existing.recentSessions = sessions.slice(0, MAX_SESSIONS_PER_DOC)
    } else {
      if (activeSec < SKIM_THRESHOLD_SEC) {
        return { recorded: false, relPath, state: computeMemoryState(existing, nowMs) }
      }
      const tier = activeSec >= DEEP_THRESHOLD_SEC ? 'deep' : 'skim'
      if (tier === 'deep') existing.deepCount = Number(existing.deepCount ?? 0) + 1
      else existing.skimCount = Number(existing.skimCount ?? 0) + 1

      existing.totalActiveSec = Number(existing.totalActiveSec ?? 0) + activeSec
      existing.maxScrollPct = Math.max(Number(existing.maxScrollPct ?? 0), maxScrollPct)
      existing.firstReadAt = existing.firstReadAt ?? nowIso
      existing.lastReadAt = nowIso
      existing.recentSessions = [
        { at: nowIso, sec: activeSec, tier, scrollPct: maxScrollPct },
        ...sessions,
      ].slice(0, MAX_SESSIONS_PER_DOC)
    }

    store.docs[relPath] = existing
    store.updatedAt = nowIso
    if (filePath) await saveStore(filePath, store)

    return {
      recorded: true,
      relPath,
      state: computeMemoryState(existing, nowMs),
      summary: summarizeStore(store, nowMs).summary,
    }
  })

  writeChain = task.catch(() => {})
  return task
}
