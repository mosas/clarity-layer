import type { ReadingBlock, ReadingDocument } from '@clarity/core'
import { useDocumentStore } from '../state/document.store'
import { Block } from './Block'
import { Outline } from './Outline'
import { EyeRestOverlay } from './EyeRestOverlay'
import { ReaderShell } from './ReaderShell'
import { useReadingPosition } from '../hooks/useReadingPosition'
import { useEyeRest } from '../hooks/useEyeRest'

function bodyBlocks(doc: ReadingDocument): ReadingBlock[] {
  const first = doc.blocks[0]
  if (first?.type === 'heading' && first.text.trim() === doc.meta.title.trim()) {
    return doc.blocks.slice(1)
  }
  return doc.blocks
}

export function ReaderView() {
  const doc = useDocumentStore(s => s.doc)
  useReadingPosition()
  const { resting, dismiss } = useEyeRest()

  if (!doc) return null

  const lang = doc.meta.language ?? ''

  return (
    <ReaderShell>
      <Outline />
      <article className="clarity-article" lang={lang || undefined} data-lang={lang}>
        <header className="clarity-article-header">
          {doc.meta.title && <h1 className="clarity-article-title">{doc.meta.title}</h1>}
          {doc.meta.author && <p className="clarity-article-byline">{doc.meta.author}</p>}
        </header>
        {bodyBlocks(doc).map(b => <Block key={b.id} block={b} />)}
      </article>
      {resting && <EyeRestOverlay onDismiss={dismiss} />}
    </ReaderShell>
  )
}
