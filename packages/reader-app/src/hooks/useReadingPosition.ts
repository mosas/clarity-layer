import { useEffect } from 'react'
import { ReadingPositionStore } from '@clarity/storage'
import { useDocumentStore } from '../state/document.store'

const store = new ReadingPositionStore()

export function useReadingPosition() {
  const doc = useDocumentStore(s => s.doc)
  const currentBlockId = useDocumentStore(s => s.currentBlockId)

  useEffect(() => {
    if (!doc || !currentBlockId) return
    store.save({
      url: doc.meta.sourceUrl,
      blockId: currentBlockId,
      updatedAt: Date.now(),
    })
  }, [doc, currentBlockId])
}
