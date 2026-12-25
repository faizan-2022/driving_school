// Allow only https links, so "javascript:" or "data:" URLs can never reach an href.
export function safeUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : undefined
  } catch {
    return undefined
  }
}