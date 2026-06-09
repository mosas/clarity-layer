import { extractArticle } from '@clarity/extractor'
import type { ReadingDocument } from '@clarity/core'

export function runExtract(): ReadingDocument {
  return extractArticle(document, location.href)
}
