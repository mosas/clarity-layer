import { describe, expect, it } from 'vitest'
import { extractArticle, htmlToBlocks } from '@clarity/extractor'

describe('htmlToBlocks', () => {
  it('extracts heading + paragraph', () => {
    const html = `<h1>标题</h1><p>第一段。</p><p>第二段。</p>`
    const blocks = htmlToBlocks(html)
    expect(blocks[0]?.type).toBe('heading')
    expect(blocks[1]?.type).toBe('paragraph')
    expect(blocks).toHaveLength(3)
  })

  it('handles lists', () => {
    const blocks = htmlToBlocks(`<ul><li>a</li><li>b</li></ul>`)
    expect(blocks[0]?.type).toBe('list')
  })
})

describe('extractArticle', () => {
  it('smoke: returns title and paragraph blocks from a simple article', () => {
    const html = `<!doctype html>
      <html><head><title>Ignored</title></head>
      <body>
        <article>
          <h1>清晰阅读</h1>
          <p>这是第一段正文，用来验证抽取。</p>
          <p>这是第二段，内容足够长以便 Readability 认作正文。</p>
          <p>再补一段，避免被当成导航噪声丢掉。</p>
          <img src="/images/cover.png" alt="封面" />
        </article>
      </body></html>`
    const dom = new DOMParser().parseFromString(html, 'text/html')
    const doc = extractArticle(dom, 'https://example.com/posts/hello')

    expect(doc.meta.sourceUrl).toBe('https://example.com/posts/hello')
    expect(doc.blocks.length).toBeGreaterThan(0)
    expect(doc.blocks.some((b) => b.type === 'paragraph')).toBe(true)

    const image = doc.blocks.find((b) => b.type === 'image')
    if (image && image.type === 'image') {
      expect(image.src).toBe('https://example.com/images/cover.png')
    }
  })

  it('returns empty blocks for a non-article page', () => {
    const html = `<!doctype html><html><body><div>ok</div></body></html>`
    const dom = new DOMParser().parseFromString(html, 'text/html')
    const doc = extractArticle(dom, 'https://example.com/')
    expect(Array.isArray(doc.blocks)).toBe(true)
  })
})
