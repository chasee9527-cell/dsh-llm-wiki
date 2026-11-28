import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { computeMemoryState, readTelemetry, recordReadingSession } from '../host/telemetry.mjs'

test('computeMemoryState classifies unread, fresh, fading, dormant, and anchored tiers accurately', () => {
  const now = Date.parse('2026-11-28T12:00:00Z')

  assert.equal(computeMemoryState(null, now).tier, 'unread')

  const fresh = computeMemoryState(
    { skimCount: 0, deepCount: 1, totalActiveSec: 90, lastReadAt: '2026-11-27T12:00:00Z' },
    now,
  )
  assert.equal(fresh.tier, 'fresh')

  const fading = computeMemoryState(
    { skimCount: 0, deepCount: 1, totalActiveSec: 90, lastReadAt: '2026-11-22T12:00:00Z' },
    now,
  )
  assert.equal(fading.tier, 'fading')

  const dormant = computeMemoryState(
    { skimCount: 0, deepCount: 1, totalActiveSec: 90, lastReadAt: '2026-11-01T12:00:00Z' },
    now,
  )
  assert.equal(dormant.tier, 'dormant')

  const anchored = computeMemoryState(
    { skimCount: 0, deepCount: 4, totalActiveSec: 600, lastReadAt: '2026-10-01T12:00:00Z' },
    now,
  )
  assert.equal(anchored.tier, 'anchored')
  assert.equal(anchored.retention, 1)
})

test('recordReadingSession ignores <20s bounce and persists >=60s deep sessions cleanly', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-llm-wiki-telemetry-'))
  const file = join(dir, 'telemetry.json')
  try {
    const bounce = await recordReadingSession(file, {
      relPath: '20_Wiki/Concepts/Agent_Harness_Architecture.md',
      activeSec: 12,
      maxScrollPct: 20,
    })
    assert.equal(bounce.recorded, false)

    const deep = await recordReadingSession(file, {
      relPath: '20_Wiki/Concepts/Agent_Harness_Architecture.md',
      activeSec: 75,
      maxScrollPct: 85,
    })
    assert.equal(deep.recorded, true)
    assert.equal(deep.state.deepCount, 1)
    assert.equal(deep.state.tier, 'fresh')

    const snapshot = await readTelemetry(file)
    assert.equal(snapshot.summary.deepDocsCount, 1)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
