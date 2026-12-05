import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import type { ReadingDocument } from '@clarity/core'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ReaderView } from '../../packages/reader-app/src/components/ReaderView'
import { useDocumentStore } from '../../packages/reader-app/src/state/document.store'

vi.hoisted(() => {
  const memory = new Map<string, string>()
  const localStorage = {
    getItem(key: string) { return memory.has(key) ? memory.get(key)! : null },
    setItem(key: string, value: string) { memory.set(key, value) },
    removeItem(key: string) { memory.delete(key) },
    clear() { memory.clear() },
    key() { return null },
    get length() { return memory.size },
  }
  Object.defineProperty(window, 'localStorage', {
    value: localStorage,
    configurable: true,
    writable: true,
  })
})

const sample: ReadingDocument = {
  meta: { title: 'Position', language: 'zh', sourceUrl: 'about:position' },
  blocks: [
    { type: 'heading', level: 1, id: 'h1', text: 'Position' },
    { type: 'paragraph', id: 'p1', children: [{ type: 'text', text: 'First paragraph.' }] },
    { type: 'heading', level: 2, id: 'h2', text: 'Later heading' },
    { type: 'paragraph', id: 'p2', children: [{ type: 'text', text: 'Second paragraph.' }] },
  ],
}

const POSITION_KEY = 'clarity:reading-position'

describe('reading position', () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  let root: Root | null = null
  let container: HTMLDivElement | null = null

  afterEach(() => {
    act(() => {
      root?.unmount()
    })
    container?.remove()
    root = null
    container = null
    useDocumentStore.setState({ doc: null, currentBlockId: null })
    window.localStorage.removeItem(POSITION_KEY)
    vi.unstubAllGlobals()
  })

  function render() {
    container = document.createElement('div')
    document.body.appendChild(container)
    act(() => {
      root = createRoot(container!)
      root.render(<ReaderView />)
    })
    return container
  }

  it('restores the saved block when the document opens', () => {
    window.localStorage.setItem(POSITION_KEY, JSON.stringify([
      { url: sample.meta.sourceUrl, blockId: 'h2', updatedAt: 1 },
    ]))

    useDocumentStore.getState().setDoc(sample)
    render()

    expect(useDocumentStore.getState().currentBlockId).toBe('h2')
    expect(document.getElementById('h2')?.className).toContain('clarity-current-block')
  })

  it('saves the block that enters the reading band', async () => {
    let callback: IntersectionObserverCallback | null = null
    class MockObserver {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb
      }
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() { return [] }
    }
    vi.stubGlobal('IntersectionObserver', MockObserver)

    useDocumentStore.getState().setDoc(sample)
    render()

    const target = document.getElementById('p2')
    expect(target).not.toBeNull()
    expect(callback).not.toBeNull()

    await act(async () => {
      callback!([{
        isIntersecting: true,
        target: target!,
        boundingClientRect: { top: 12 } as DOMRectReadOnly,
        intersectionRatio: 1,
        intersectionRect: {} as DOMRectReadOnly,
        rootBounds: null,
        time: 0,
      }], {} as IntersectionObserver)
      await Promise.resolve()
    })

    expect(useDocumentStore.getState().currentBlockId).toBe('p2')
    const stored = JSON.parse(window.localStorage.getItem(POSITION_KEY) ?? '[]') as { blockId: string }[]
    expect(stored.some(item => item.blockId === 'p2')).toBe(true)
  })
})
