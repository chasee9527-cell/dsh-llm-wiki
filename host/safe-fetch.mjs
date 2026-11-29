/** Bounded requests with DNS pinned to an address validated for each redirect. */
import { lookup } from 'node:dns/promises'
import { request as httpRequest } from 'node:http'
import { request as httpsRequest } from 'node:https'
import { isIP } from 'node:net'

export function isPublicAddress(address) {
  const version = isIP(address)
  if (version === 4) {
    const [a,b] = address.split('.').map(Number)
    return !(a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && (b === 168 || b === 0)) || (a === 198 && (b === 18 || b === 19)))
  }
  if (version === 6) {
    // Only global unicast; explicitly exclude IPv4-mapped and transition ranges.
    const first = parseInt(address.split(':')[0] || '0', 16)
    return first >= 0x2000 && first <= 0x3fff && !/^2001:(?:db8|0|2):/i.test(address)
  }
  return false
}

export async function safeFetchText(input, { allowPrivate = false, maxBytes = 2 * 1024 * 1024, maxRedirects = 5, timeoutMs = 12000, headers = {}, resolveHost = lookup } = {}) {
  let url = new URL(input)
  for (let hop = 0; hop <= maxRedirects; hop++) {
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Invalid URL')
    const host = url.hostname.replace(/^\[|\]$/g, '')
    const answers = isIP(host) ? [{ address: host, family: isIP(host) }] : await resolveHost(host, { all: true, verbatim: true })
    if (!answers.length || answers.some(a => !isIP(a.address) || (!allowPrivate && !isPublicAddress(a.address)))) throw new Error('Private or invalid radar URL address')
    const selected = answers[0]
    const result = await new Promise((resolve, reject) => {
      const req = (url.protocol === 'https:' ? httpsRequest : httpRequest)(url, {
        headers: { ...headers, 'accept-encoding': 'identity' },
        lookup: (_hostname, options, callback) => options.all ? callback(null, [selected]) : callback(null, selected.address, selected.family),
      }, res => {
        if ([301,302,303,307,308].includes(res.statusCode)) { res.resume(); return resolve({ redirect: res.headers.location }) }
        if (res.statusCode < 200 || res.statusCode >= 300) { res.resume(); return reject(new Error(`HTTP ${res.statusCode}`)) }
        const type = String(res.headers['content-type'] || '').split(';')[0].trim().toLowerCase()
        if (!/^(text\/(plain|html|markdown|xml)|application\/(rss\+xml|atom\+xml|xml|xhtml\+xml|json))$/.test(type)) { res.resume(); return reject(new Error(`Unsupported content type: ${type || '(missing)'}`)) }
        let size = 0
        const chunks = []
        res.on('data', chunk => { size += chunk.length; if (size > maxBytes) { reject(new Error('Response exceeds byte limit')); res.destroy(); req.destroy(); return } chunks.push(chunk) })
        res.on('end', () => resolve({ text: Buffer.concat(chunks).toString('utf8') }))
        res.on('error', reject)
      })
      req.setTimeout(timeoutMs, () => req.destroy(new Error('Request timed out')))
      req.on('error', reject)
      req.end()
    })
    if (result.redirect !== undefined) {
      if (!result.redirect || hop === maxRedirects) throw new Error('Invalid or excessive redirects')
      url = new URL(result.redirect, url)
      continue
    }
    return result.text
  }
  throw new Error('Excessive redirects')
}
