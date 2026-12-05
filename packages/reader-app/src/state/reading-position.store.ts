import { type ReadingPosition } from '@clarity/storage'
import { useDocumentStore } from './document.store'

/** Same key ReadingPositionStore writes through createStorage('clarity'). */
const POSITION_STORAGE_KEY = 'clarity:reading-position'

export function readStoredReadingPosition(url: string): ReadingPosition | undefined {
  if (typeof window === 'undefined') return
  try {
    const raw = window.localStorage?.getItem(POSITION_STORAGE_KEY)
    if (!raw) return
    const all = JSON.parse(raw) as ReadingPosition[]
    return all.find(item => item.url === url)
  } catch {
    return
  }
}

function scrollToBlock(blockId: string) {
  if (typeof document === 'undefined') return
  setTimeout(() => {
    document.getElementById(blockId)?.scrollIntoView?.({ block: 'start' })
  }, 0)
}

/** Restore the saved block for this document, before the reader overwrites it. */
export function restoreReadingPosition(url: string): string | null {
  const saved = readStoredReadingPosition(url)
  if (!saved) return null
  const state = useDocumentStore.getState()
  if (state.currentBlockId !== saved.blockId) {
    state.setCurrentBlockId(saved.blockId)
  }
  scrollToBlock(saved.blockId)
  return saved.blockId
}

useDocumentStore.subscribe((state, previous) => {
  if (!state.doc || state.doc === previous.doc) return
  restoreReadingPosition(state.doc.meta.sourceUrl)
})
