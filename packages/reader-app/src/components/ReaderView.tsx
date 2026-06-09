import { useDocumentStore } from '../state/document.store'
import { Block } from './Block'
import { Outline } from './Outline'
import { EyeRestOverlay } from './EyeRestOverlay'
import { useReadingPosition } from '../hooks/useReadingPosition'
import { useEyeRest } from '../hooks/useEyeRest'

export function ReaderView() {
  const doc = useDocumentStore(s => s.doc)
  useReadingPosition()
  const { resting, dismiss } = useEyeRest()

  if (!doc) return null

  return (
    <>
      <Outline />
      <article className="clarity-article">
        <header style={{ marginBottom: 28 }}>
          <h1 style={{ marginBottom: 8 }}>{doc.meta.title}</h1>
          {doc.meta.author && (
            <div style={{ opacity: 0.7, fontSize: '0.9em' }}>{doc.meta.author}</div>
          )}
        </header>
        {doc.blocks.map(b => <Block key={b.id} block={b} />)}
      </article>
      {resting && <EyeRestOverlay onDismiss={dismiss} />}
    </>
  )
}
