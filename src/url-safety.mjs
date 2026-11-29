export function safeMarkdownUrl(value, image = false) {
  try {
    const url = new URL(value)
    return image ? ['http:', 'https:'].includes(url.protocol) : ['http:', 'https:', 'mailto:'].includes(url.protocol)
  } catch { return false }
}
