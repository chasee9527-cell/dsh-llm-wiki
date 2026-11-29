/** Cross-process file transactions and same-directory atomic replacement. */
import { open, mkdir, readFile, rename, stat, unlink } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'

const queues = new Map()
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

export async function withFileLock(path, operation) {
  if (!path) return operation()
  const key = resolve(path)
  const prior = queues.get(key) || Promise.resolve()
  const task = prior.catch(() => {}).then(async () => {
    await mkdir(dirname(key), { recursive: true })
    const lock = `${key}.lock`
    const token = randomUUID()
    let handle
    for (let i = 0; i < 600; i++) {
      try {
        handle = await open(lock, 'wx', 0o600)
        await handle.writeFile(JSON.stringify({ pid: process.pid, token }))
        await handle.close()
        break
      } catch (error) {
        if (error.code !== 'EEXIST') throw error
        try {
          const info = await stat(lock)
          if (Date.now() - info.mtimeMs > 120000) {
            let data
            try { data = JSON.parse(await readFile(lock, 'utf8')) } catch (e) { if (e.code === 'ENOENT') continue }
            let alive = Number.isInteger(data?.pid) && data.pid > 0
            if (alive) try { process.kill(data.pid, 0) } catch (e) { if (e.code === 'ESRCH') alive = false }
            if (!alive) {
              const current = await stat(lock).catch(() => null)
              if (current && current.ino === info.ino && current.mtimeMs === info.mtimeMs) await unlink(lock).catch(() => {})
            }
          }
        } catch (e) { if (e.code !== 'ENOENT' && !(e instanceof SyntaxError)) throw e }
        await delay(50)
      }
    }
    if (!handle) throw new Error(`Timed out acquiring lock for ${key}`)
    try { return await operation() } finally {
      try { const owner = JSON.parse(await readFile(lock, 'utf8')); if (owner.token === token) await unlink(lock) } catch (e) { if (e.code !== 'ENOENT') throw e }
    }
  })
  queues.set(key, task)
  try { return await task } finally { if (queues.get(key) === task) queues.delete(key) }
}

export async function atomicWrite(path, content, { expected } = {}) {
  await mkdir(dirname(path), { recursive: true })
  let mode = 0o600
  try { mode = (await stat(path)).mode & 0o7777 } catch (e) { if (e.code !== 'ENOENT') throw e }
  const temp = `${path}.${randomUUID()}.tmp`
  let handle
  try {
    handle = await open(temp, 'wx', mode)
    await handle.chmod(mode)
    await handle.writeFile(content, 'utf8')
    await handle.close()
    handle = null
    if (expected !== undefined && await readFile(path, 'utf8') !== expected) throw new Error('File changed during write; retry')
    await rename(temp, path)
  } catch (e) {
    await handle?.close().catch(() => {})
    await unlink(temp).catch(() => {})
    throw e
  }
}
