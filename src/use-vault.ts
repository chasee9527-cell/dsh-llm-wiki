import React from 'react'

import {
  ApiError,
  fetchRadar,
  fetchVaultDoc,
  fetchVaultFeed,
  fetchVaultList,
  fetchVaultStats,
  fetchVaultTree,
  type RadarData,
  type ResourceState,
  type VaultDoc,
  type VaultFeed,
  type VaultFeedChannel,
  type VaultList,
  type VaultStats,
  type VaultTree,
} from './api'

function toErrorState(error: unknown): { status: 'error'; message: string; hint?: string } {
  if (error instanceof ApiError) {
    return { status: 'error', message: error.message, hint: error.hint }
  }
  if (error instanceof Error) return { status: 'error', message: error.message }
  return { status: 'error', message: String(error) }
}

function useResource<T>(
  load: (signal: AbortSignal) => Promise<T>,
  key: string,
  nonce: number,
): { state: ResourceState<T>; busy: boolean; reload: () => void } {
  const [state, setState] = React.useState<ResourceState<T>>({ status: 'loading' })
  const [loadedKey, setLoadedKey] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)
  const [localNonce, setLocalNonce] = React.useState(0)

  const loadRef = React.useRef(load)
  loadRef.current = load

  React.useEffect(() => {
    const controller = new AbortController()
    let alive = true
    setBusy(true)
    setState((previous) => (previous.status === 'ready' ? previous : { status: 'loading' }))

    loadRef
      .current(controller.signal)
      .then((data) => {
        if (alive) { setLoadedKey(key); setState({ status: 'ready', data }) }
      })
      .catch((error: unknown) => {
        if (!alive || controller.signal.aborted) return
        setState(toErrorState(error))
      })
      .finally(() => {
        if (alive) setBusy(false)
      })

    return () => {
      alive = false
      controller.abort()
    }
  }, [key, nonce, localNonce])

  const reload = React.useCallback(() => setLocalNonce((value) => value + 1), [])

  return { state: loadedKey !== key && state.status === 'ready' ? { status: 'loading' as const } : state, busy: busy || loadedKey !== key, reload }
}

export function useDebounced<T>(value: T, delay = 220): T {
  const [debounced, setDebounced] = React.useState(value)

  React.useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debounced
}

export function useVaultTree(nonce = 0) {
  return useResource<VaultTree>((signal) => fetchVaultTree(signal), 'tree', nonce)
}

export type VaultListParams = {
  section: string
  platform: string
  status: string
  q: string
}

export function useVaultList(params: VaultListParams, nonce = 0) {
  const key = JSON.stringify(params)
  return useResource<VaultList>((signal) => fetchVaultList(params, signal), key, nonce)
}

export function useVaultDoc(relPath: string | null, nonce = 0) {
  return useResource<VaultDoc | null>(
    (signal) => (relPath ? fetchVaultDoc(relPath, signal) : Promise.resolve(null)),
    relPath ?? '',
    nonce,
  )
}

export function useVaultStats(nonce = 0) {
  return useResource<VaultStats>((signal) => fetchVaultStats(signal), 'stats', nonce)
}

export function useVaultFeed(channel: VaultFeedChannel, seed = 0, nonce = 0) {
  return useResource<VaultFeed>(
    (signal) => fetchVaultFeed({ channel, seed: seed || undefined }, signal),
    `feed:${channel}:${seed}`,
    nonce,
  )
}

export function useRadar(nonce = 0, date = '') {
  return useResource<RadarData>((signal) => fetchRadar(signal, date), `radar:${date}`, nonce)
}
