import { Readability } from '@mozilla/readability'
import type { ReadingDocument } from '@clarity/core'
import { htmlToBlocks } from './html-to-blocks'
import { extractMetadata } from './metadata'
import { cleanForExtraction } from './dom-cleaner'

/**
 * Turn a live Document into our semantic ReadingDocument.
 *
 * We deliberately wrap Readability so the rest of the system depends on our
 * own AST, never on Readability's internal shape.
 */
export function extractArticle(doc: Document, sourceUrl: string): ReadingDocument {
  const cleaned = cleanForExtraction(doc)
  const article = new Readability(cleaned).parse()
  const html = article?.content ?? ''
  const blocks = htmlToBlocks(html)

  const meta = extractMetadata(doc, sourceUrl)
  if (article?.title) meta.title = article.title
  if (article?.byline) meta.author = article.byline
  if (article?.siteName) meta.siteName = article.siteName
  if (article?.lang) meta.language = article.lang
  if (article?.length) meta.estimatedReadingMinutes = Math.max(1, Math.round(article.length / 1500))

  return { meta, blocks }
}
