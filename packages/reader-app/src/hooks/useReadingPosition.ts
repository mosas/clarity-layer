import { useEffect } from 'react'
import { ReadingPositionStore } from '@clarity/storage'
import { useDocumentStore } from '../state/document.store'
import { isReadingPositionRestoring } from '../state/reading-position.store'

const store = new ReadingPositionStore()

export function useReadingPosition() {
  const doc = useDocumentStore(s => s.doc)
  const currentBlockId = useDocumentStore(s => s.currentBlockId)

  useEffect(() => {
    if (!doc || !currentBlockId || isReadingPositionRestoring()) return
    void store.save({
      url: doc.meta.sourceUrl,
      blockId: currentBlockId,
      updatedAt: Date.now(),
    })
  }, [doc, currentBlockId])

  useEffect(() => {
    if (!doc || typeof IntersectionObserver === 'undefined') return
    const article = document.querySelector('article.clarity-article')
    if (!article) return
    const nodes = article.querySelectorAll<HTMLElement>('[data-block-id]')
    if (nodes.length === 0) return

    const visible = new Map<HTMLElement, number>()
    const observer = new IntersectionObserver((entries) => {
      if (isReadingPositionRestoring()) return
      for (const entry of entries) {
        const target = entry.target
        if (!(target instanceof HTMLElement)) continue
        if (entry.isIntersecting) visible.set(target, entry.boundingClientRect.top)
        else visible.delete(target)
      }
      let best: HTMLElement | null = null
      let bestTop = Number.POSITIVE_INFINITY
      for (const [el, top] of visible) {
        if (top < bestTop) {
          best = el
          bestTop = top
        }
      }
      const id = best?.getAttribute('data-block-id')
      if (!id) return
      const state = useDocumentStore.getState()
      if (state.currentBlockId !== id) state.setCurrentBlockId(id)
    }, {
      root: null,
      // A band near the top of the viewport is the line the reader is on.
      rootMargin: '-12% 0px -68% 0px',
      threshold: [0, 0.25, 0.5, 1],
    })

    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [doc])
}
