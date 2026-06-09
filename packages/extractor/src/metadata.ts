import type { ReadingDocumentMeta } from '@clarity/core'

function metaContent(doc: Document, name: string): string | undefined {
  const el =
    doc.querySelector(`meta[name="${name}"]`) ??
    doc.querySelector(`meta[property="${name}"]`)
  return el?.getAttribute('content') ?? undefined
}

export function extractMetadata(doc: Document, sourceUrl: string): ReadingDocumentMeta {
  const title = doc.title || metaContent(doc, 'og:title') || ''
  const author = metaContent(doc, 'article:author') || metaContent(doc, 'author')
  const publishedAt = metaContent(doc, 'article:published_time') || metaContent(doc, 'pubdate')
  const siteName = metaContent(doc, 'og:site_name')
  const language = doc.documentElement.lang || metaContent(doc, 'og:locale')
  return { title, author, publishedAt, siteName, language, sourceUrl }
}
