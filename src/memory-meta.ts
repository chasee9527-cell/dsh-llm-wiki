import type { DocMemoryState, MemoryTier } from './api'
import type { ChipColor } from './components/base/badges/chip'

export type MemoryDisplay = {
  tier: MemoryTier
  label: string
  shortLabel: string
  chipColor: ChipColor
  dotColor: string
}

const DISPLAY_MAP: Record<MemoryTier, MemoryDisplay> = {
  anchored: {
    tier: 'anchored',
    label: '常读基石',
    shortLabel: '基石',
    chipColor: 'lime',
    dotColor: 'var(--atlas-ok)',
  },
  fresh: {
    tier: 'fresh',
    label: '记忆鲜活',
    shortLabel: '鲜活',
    chipColor: 'soft',
    dotColor: 'var(--atlas-chart-3)',
  },
  fading: {
    tier: 'fading',
    label: '渐渐淡去',
    shortLabel: '待温故',
    chipColor: 'orange',
    dotColor: 'var(--atlas-accent)',
  },
  dormant: {
    tier: 'dormant',
    label: '久未重温',
    shortLabel: '久未重温',
    chipColor: 'soft',
    dotColor: 'var(--atlas-muted)',
  },
  unread: {
    tier: 'unread',
    label: '待初遇',
    shortLabel: '待初遇',
    chipColor: 'soft',
    dotColor: 'var(--atlas-track)',
  },
}

export function getMemoryDisplay(tier?: MemoryTier | null): MemoryDisplay {
  return DISPLAY_MAP[tier ?? 'unread'] ?? DISPLAY_MAP.unread
}

export function formatReadingDuration(seconds: number): string {
  const sec = Math.max(0, Math.round(seconds))
  if (sec < 60) return `${sec}s`
  const mins = Math.floor(sec / 60)
  if (mins < 60) return `${mins}m`
  const hrs = Math.floor(mins / 60)
  const rem = mins % 60
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`
}

export function describeMemoryFootprint(memory?: DocMemoryState | null): string {
  if (!memory || memory.tier === 'unread') return '尚未精读'
  const parts: string[] = [getMemoryDisplay(memory.tier).label]
  if (memory.deepCount > 0) parts.push(`精读 ${memory.deepCount} 次`)
  else if (memory.skimCount > 0) parts.push(`浅览 ${memory.skimCount} 次`)
  if (memory.totalActiveSec >= 20) parts.push(`累计 ${formatReadingDuration(memory.totalActiveSec)}`)
  if (memory.retention !== null && memory.tier !== 'anchored') {
    parts.push(`鲜活度 ${Math.round(memory.retention * 100)}%`)
  }
  return parts.join(' · ')
}
