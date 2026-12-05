import { describe, expect, it } from 'vitest'
import {
  isEmptyDocument,
  isRestrictedUrl,
} from '../../packages/extension/src/page-guards'
import type { ReadingDocument } from '@clarity/core'

describe('isRestrictedUrl', () => {
  it('blocks browser-internal and store pages', () => {
    expect(isRestrictedUrl('chrome://extensions')).toBe(true)
    expect(isRestrictedUrl('edge://settings')).toBe(true)
    expect(isRestrictedUrl('about:blank')).toBe(true)
    expect(isRestrictedUrl('chrome-extension://abc/popup.html')).toBe(true)
    expect(isRestrictedUrl('https://chrome.google.com/webstore/detail/x')).toBe(true)
    expect(isRestrictedUrl('https://example.com/file.PDF')).toBe(true)
    expect(isRestrictedUrl(undefined)).toBe(true)
  })

  it('allows ordinary http(s) articles', () => {
    expect(isRestrictedUrl('https://example.com/blog/post')).toBe(false)
    expect(isRestrictedUrl('http://localhost:3000/article')).toBe(false)
  })
})

describe('isEmptyDocument', () => {
  it('treats missing blocks as empty', () => {
    const doc = { meta: { title: 't', sourceUrl: 'u' }, blocks: [] } as ReadingDocument
    expect(isEmptyDocument(doc)).toBe(true)
  })

  it('accepts a document with a paragraph', () => {
    const doc: ReadingDocument = {
      meta: { title: 't', sourceUrl: 'u' },
      blocks: [
        { type: 'paragraph', id: 'p1', children: [{ type: 'text', text: 'hello' }] },
      ],
    }
    expect(isEmptyDocument(doc)).toBe(false)
  })
})
