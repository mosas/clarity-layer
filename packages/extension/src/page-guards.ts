import type { ReadingDocument } from '@clarity/core'

export type ExtractErrorCode =
  | 'RESTRICTED'
  | 'NO_TAB'
  | 'INJECT_FAILED'
  | 'EMPTY'
  | 'TIMEOUT'
  | 'UNKNOWN'

export interface ExtractError {
  code: ExtractErrorCode
  message: string
}

const RESTRICTED_PROTOCOLS = new Set([
  'chrome:',
  'chrome-extension:',
  'chrome-search:',
  'chrome-untrusted:',
  'edge:',
  'about:',
  'devtools:',
  'view-source:',
  'data:',
  'blob:',
  'file:',
])

/**
 * Pages where scripting.executeScript is refused or useless.
 * Pure function — safe to unit test without chrome.*.
 */
export function isRestrictedUrl(url: string | undefined | null): boolean {
  if (!url) return true
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return true
  }
  if (RESTRICTED_PROTOCOLS.has(parsed.protocol)) return true
  // Chrome / Edge Web Store
  if (
    (parsed.hostname === 'chrome.google.com' ||
      parsed.hostname === 'microsoftedge.microsoft.com') &&
    parsed.pathname.includes('/webstore')
  ) {
    return true
  }
  // Direct PDF navigations
  if (parsed.pathname.toLowerCase().endsWith('.pdf')) return true
  return false
}

export function restrictedError(url?: string | null): ExtractError {
  return {
    code: 'RESTRICTED',
    message:
      '此页面无法提取正文（浏览器内部页、扩展页、应用商店或 PDF）。请打开一篇普通网页文章后再试。',
  }
}

/** A document with no readable blocks is treated as a failed extract. */
export function isEmptyDocument(doc: ReadingDocument): boolean {
  if (!doc?.blocks?.length) return true
  return !doc.blocks.some((b) => {
    if (b.type === 'paragraph') return (b.children?.length ?? 0) > 0
    if (b.type === 'heading') return Boolean(b.text?.trim())
    if (b.type === 'list') return (b.items?.length ?? 0) > 0
    if (b.type === 'quote') return (b.blocks?.length ?? 0) > 0
    if (b.type === 'code') return Boolean(b.code?.trim())
    if (b.type === 'image') return Boolean(b.src)
    return false
  })
}

export function emptyExtractError(): ExtractError {
  return {
    code: 'EMPTY',
    message:
      '没有识别到正文。这一页可能不是文章，或内容由脚本动态加载。可以换一篇静态文章，或稍后再试。',
  }
}
