import { describe, expect, it } from 'vitest'
import { htmlToBlocks } from '@clarity/extractor'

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
