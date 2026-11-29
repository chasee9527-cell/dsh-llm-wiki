/**
 * Pre-publish privacy & hygiene scanner for `dsh-llm-wiki`.
 * Scans all tracked/working files (excluding node_modules, .git, .data, client.js)
 * for local usernames, absolute home paths, private project leaks, or secrets.
 */
import { readdir, readFile } from 'node:fs/promises'
import { extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))

const SKIP_DIRS = new Set(['.git', 'node_modules', '.data'])
const SKIP_FILES = new Set(['package-lock.json', 'scan-privacy.mjs'])
const TEXT_EXTS = new Set(['.js', '.mjs', '.cjs', '.ts', '.tsx', '.json', '.md', '.yml', '.yaml', '.css', '.svg', '.txt', ''])

const RULES = [
  { name: 'macOS home path', regex: /\/Users\/[A-Za-z0-9_.-]+\//g },
  { name: 'Windows home path', regex: /C:\\Users\\[A-Za-z0-9_.-]+\\/gi },
  { name: 'private repo reference', regex: /ai-knowledge-atlas|ai-pm-atlas/gi },
  { name: 'private vault typo', regex: /Obisdian\s+vault/gi },
  { name: 'private interview strings', regex: /AI产品经理求职|面试逐字稿|progress\.json|edits\.json/g },
  { name: 'private key', regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g },
  { name: 'credential assignment', regex: /(?:api[_-]?key|access[_-]?token|secret[_-]?key)\s*[:=]\s*['"][A-Za-z0-9_\-]{24,}['"]/gi },
  { name: 'potential API secret', regex: /\b(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z\-_]{30,})\b/g },
  { name: 'phone number pattern', regex: /(?<!\d)1[3-9]\d{9}(?!\d)/g },
]

async function walk(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue
    const abs = join(dir, entry.name)
    if (entry.isDirectory()) {
      await walk(abs, out)
    } else if (entry.isFile()) {
      if (SKIP_FILES.has(entry.name)) continue
      if (TEXT_EXTS.has(extname(entry.name).toLowerCase())) out.push(abs)
    }
  }
  return out
}

const files = await walk(ROOT)
const hits = []

for (const abs of files) {
  const rel = relative(ROOT, abs)
  const content = await readFile(abs, 'utf8')
  const lines = content.split('\n')
  lines.forEach((line, idx) => {
    for (const rule of RULES) {
      rule.regex.lastIndex = 0
      const match = rule.regex.exec(line)
      if (match) {
        hits.push({ rel, line: idx + 1, rule: rule.name, sample: match[0] })
      }
    }
  })
}

if (hits.length > 0) {
  console.error(`Privacy scan FAILED (${hits.length} issue(s)):`)
  for (const hit of hits) {
    console.error(`  - ${hit.rel}:${hit.line} [${hit.rule}] -> ${hit.sample}`)
  }
  process.exit(1)
}

console.log(`Privacy scan PASSED: ${files.length} files checked, 0 leaks found.`)
