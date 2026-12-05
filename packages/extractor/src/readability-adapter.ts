import { Readability } from '@mozilla/readability'
import type { ReadingBlock, ReadingDocument } from '@clarity/core'
import { htmlToBlocks } from './html-to-blocks'
import { extractMetadata } from './metadata'
import { cleanForExtraction } from './dom-cleaner'

/**
 * Resolve relative image URLs against the article's source URL so they still
 * load when the document is rendered in a new extension tab (ADR 0002).
 * We keep original http(s) URLs — never base64-dump large images into session storage.
 */
function absolutizeBlockUrls(blocks: ReadingBlock[], baseUrl: string): ReadingBlock[] {
  let base: URL | null = null
  try {
    base = new URL(baseUrl)
  } catch {
    return blocks
  }

  const resolve = (src: string): string => {
    if (!src) return src
    if (/^(https?:|data:|blob:|chrome-extension:)/i.test(src)) return src
    try {
      return new URL(src, base!).href
    } catch {
      return src
    }
  }

  const walk = (list: ReadingBlock[]): ReadingBlock[] =>
    list.map((block) => {
      if (block.type === 'image') {
        return { ...block, src: resolve(block.src) }
      }
      if (block.type === 'quote') {
        return { ...block, blocks: walk(block.blocks) }
      }
      if (block.type === 'list') {
        return {
          ...block,
          items: block.items.map((item) => walk(item)),
        }
      }
      return block
    })

  return walk(blocks)
}

/** Rewrite relative src/href on the cleaned clone against sourceUrl. */
function normalizeUrlAttributes(doc: Document, sourceUrl: string): void {
  let base: URL
  try {
    base = new URL(sourceUrl)
  } catch {
    return
  }
  for (const el of Array.from(doc.querySelectorAll('[src], [href]'))) {
    for (const attr of ['src', 'href'] as const) {
      const raw = el.getAttribute(attr)
      if (!raw) continue
      if (/^(https?:|data:|blob:|mailto:|javascript:|#)/i.test(raw)) continue
      try {
        el.setAttribute(attr, new URL(raw, base).href)
      } catch {
        /* keep original */
      }
    }
  }
}

/**
 * Turn a live Document into our semantic ReadingDocument.
 *
 * We deliberately wrap Readability so the rest of the system depends on our
 * own AST, never on Readability's internal shape.
 */
export function extractArticle(doc: Document, sourceUrl: string): ReadingDocument {
  const cleaned = cleanForExtraction(doc)
  normalizeUrlAttributes(cleaned, sourceUrl)
  const article = new Readability(cleaned).parse()
  const html = article?.content ?? ''
  const blocks = absolutizeBlockUrls(htmlToBlocks(html), sourceUrl)

  const meta = extractMetadata(doc, sourceUrl)
  if (article?.title) meta.title = article.title
  if (article?.byline) meta.author = article.byline
  if (article?.siteName) meta.siteName = article.siteName
  if (article?.lang) meta.language = article.lang
  if (article?.length) meta.estimatedReadingMinutes = Math.max(1, Math.round(article.length / 1500))

  return { meta, blocks }
}
