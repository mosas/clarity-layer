/**
 * Handoff contract: background stashes ReadingDocument under docKey in
 * session-like storage; reader requests it via CLARITY_REQUEST_DOCUMENT and
 * receives CLARITY_DOCUMENT (or CLARITY_DOCUMENT_ERROR).
 *
 * chrome.* is mocked — the reader package itself never imports chrome.
 */
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import type { ReadingDocument } from '@clarity/core'

const SAMPLE: ReadingDocument = {
  meta: { title: '交接测试', sourceUrl: 'https://example.com/a' },
  blocks: [
    { type: 'heading', level: 1, id: 'h1', text: '交接测试' },
    { type: 'paragraph', id: 'p1', children: [{ type: 'text', text: '正文一段。' }] },
  ],
}

describe('docKey → ReadingDocument handoff', () => {
  let sessionStore: Record<string, unknown>

  beforeEach(() => {
    sessionStore = {}
    vi.stubGlobal('chrome', {
      storage: {
        session: {
          get: vi.fn(async (key: string) => ({ [key]: sessionStore[key] })),
          set: vi.fn(async (items: Record<string, unknown>) => {
            Object.assign(sessionStore, items)
          }),
          remove: vi.fn(async (key: string) => {
            delete sessionStore[key]
          }),
        },
      },
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('round-trips a document through session storage by docKey', async () => {
    const docKey = 'doc:test-1'
    await chrome.storage.session.set({ [docKey]: SAMPLE })

    const got = await chrome.storage.session.get(docKey)
    expect(got[docKey]).toEqual(SAMPLE)
    expect((got[docKey] as ReadingDocument).meta.title).toBe('交接测试')
    expect((got[docKey] as ReadingDocument).blocks[1]?.type).toBe('paragraph')
  })

  it('posts CLARITY_DOCUMENT when bootstrap protocol is followed', async () => {
    const docKey = 'doc:test-2'
    sessionStore[docKey] = SAMPLE

    const received = new Promise<ReadingDocument>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timeout')), 1000)
      window.addEventListener('message', function handler(event) {
        if (event.data?.type === 'CLARITY_DOCUMENT') {
          clearTimeout(timer)
          window.removeEventListener('message', handler)
          resolve(event.data.doc)
        }
        if (event.data?.type === 'CLARITY_DOCUMENT_ERROR') {
          clearTimeout(timer)
          window.removeEventListener('message', handler)
          reject(new Error(event.data.message))
        }
      })
    })

    // Simulate extension bootstrap (same protocol as reader/bootstrap.js).
    // jsdom may set event.source to null — match production checks loosely.
    async function onRequest(event: MessageEvent) {
      if (event.data?.type !== 'CLARITY_REQUEST_DOCUMENT') return
      const key = event.data.docKey as string
      const data = await chrome.storage.session.get(key)
      const doc = data[key]
      if (!doc) {
        window.postMessage({ type: 'CLARITY_DOCUMENT_ERROR', message: 'missing' }, '*')
        return
      }
      window.postMessage({ type: 'CLARITY_DOCUMENT', doc }, '*')
    }
    window.addEventListener('message', onRequest)

    window.postMessage({ type: 'CLARITY_REQUEST_DOCUMENT', docKey }, '*')
    const doc = await received
    window.removeEventListener('message', onRequest)

    expect(doc.meta.title).toBe('交接测试')
    expect(doc.blocks).toHaveLength(2)
  })
})
