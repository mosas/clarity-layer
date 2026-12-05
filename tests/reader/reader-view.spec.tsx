import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import type { ReadingDocument } from '@clarity/core'
import { describe, expect, it, afterEach } from 'vitest'
import { ReaderView } from '../../packages/reader-app/src/components/ReaderView'
import { useDocumentStore } from '../../packages/reader-app/src/state/document.store'

const profileCss = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), '../../packages/reader-app/src/styles/profile.css'),
  'utf8',
)

const sample: ReadingDocument = {
  meta: {
    title: '视觉疲劳与长文阅读',
    author: 'Clarity',
    language: 'zh',
    sourceUrl: 'about:test',
  },
  blocks: [
    { type: 'heading', level: 1, id: 'h1', text: '视觉疲劳与长文阅读' },
    {
      type: 'paragraph',
      id: 'p1',
      children: [{ type: 'text', text: '同一篇文章，现在常常读到一半就需要休息。' }],
    },
    { type: 'heading', level: 2, id: 'h2', text: '三个变量' },
    {
      type: 'quote',
      id: 'q1',
      blocks: [
        {
          type: 'paragraph',
          id: 'qp',
          children: [{ type: 'text', text: 'The right reading environment is a profile.' }],
        },
      ],
    },
    {
      type: 'list',
      id: 'list1',
      ordered: false,
      items: [[
        { type: 'paragraph', id: 'li1', children: [{ type: 'text', text: '行宽决定追踪难度。' }] },
      ]],
    },
    { type: 'image', id: 'img1', src: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%2F%3E', alt: '暖纸色示例' },
    { type: 'code', id: 'code1', code: 'max-width: calc(var(--clarity-max-zh-chars) * 1em);' },
    { type: 'divider', id: 'd1' },
  ],
}

describe('ReaderView', () => {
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

  it('renders a single-column ReadingDocument without repeating the title', () => {
    useDocumentStore.getState().setDoc(sample)
    const view = render()

    const shell = view.querySelector('.clarity-reader')
    const article = view.querySelector('article.clarity-article')
    expect(shell).not.toBeNull()
    expect(shell?.getAttribute('style')).toBeNull()
    expect(article?.getAttribute('data-lang')).toBe('zh')
    expect(article?.querySelector('.clarity-article-title')?.textContent).toBe(sample.meta.title)
    expect(article?.querySelectorAll('h1')).toHaveLength(1)
    expect(article?.querySelector('h2')?.textContent).toBe('三个变量')
    expect(article?.textContent).toContain('同一篇文章')
    expect(article?.querySelector('blockquote')?.textContent).toContain('reading environment')
    expect(article?.querySelector('ul li')?.textContent).toContain('行宽')
    expect(article?.querySelector('img')?.getAttribute('alt')).toBe('暖纸色示例')
    expect(article?.querySelector('pre code')?.textContent).toContain('--clarity-max-zh-chars')
    expect(article?.querySelector('hr')).not.toBeNull()
    expect(article?.querySelector('.clarity-article-byline')?.textContent).toBe('Clarity')
  })

  it('renders nothing until a document is set', () => {
    const view = render()
    expect(view.querySelector('.clarity-reader')).toBeNull()
  })

  it('keeps line length on profile variables and lets media reflow', () => {
    expect(profileCss).toContain('max-width: calc(var(--clarity-max-zh-chars) * 1em)')
    expect(profileCss).toContain('max-width: calc(var(--clarity-max-en-chars) * 1ch)')
    expect(profileCss).toMatch(/article\.clarity-article img \{[^}]*max-width:\s*100%/)
    expect(profileCss).toMatch(/article\.clarity-article pre \{[^}]*overflow-x:\s*auto/)
    expect(profileCss).not.toMatch(/\.clarity-reader[^{]*\{[^}]*\bwidth:\s*\d+px/)
  })
})
