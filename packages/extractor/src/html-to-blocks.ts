import {
  type InlineNode, type ReadingBlock, generateBlockId,
} from '@clarity/core'

function inlineFromNode(node: Node): InlineNode[] {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = (node.textContent ?? '').replace(/\s+/g, ' ')
    return text ? [{ type: 'text', text }] : []
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return []
  const el = node as Element
  const tag = el.tagName.toLowerCase()
  const kids = Array.from(el.childNodes).flatMap(inlineFromNode)
  switch (tag) {
    case 'strong':
    case 'b':
      return [{ type: 'strong', children: kids }]
    case 'em':
    case 'i':
      return [{ type: 'em', children: kids }]
    case 'code':
      return [{ type: 'code', text: el.textContent ?? '' }]
    case 'a':
      return [{ type: 'link', href: (el as HTMLAnchorElement).href, children: kids }]
    default:
      return kids
  }
}

function blockFromElement(el: Element): ReadingBlock | ReadingBlock[] | null {
  const tag = el.tagName.toLowerCase()
  const seed = tag + ':' + (el.textContent ?? '').slice(0, 60)
  const id = generateBlockId(seed)

  if (tag.match(/^h[1-4]$/)) {
    return {
      type: 'heading',
      level: parseInt(tag[1]!) as 1 | 2 | 3 | 4,
      id,
      text: (el.textContent ?? '').trim(),
    }
  }
  if (tag === 'p') {
    const children = Array.from(el.childNodes).flatMap(inlineFromNode)
    if (children.length === 0) return null
    return { type: 'paragraph', id, children }
  }
  if (tag === 'blockquote') {
    const inner = Array.from(el.children).flatMap(c => {
      const r = blockFromElement(c)
      return r ? (Array.isArray(r) ? r : [r]) : []
    })
    return { type: 'quote', id, blocks: inner }
  }
  if (tag === 'ul' || tag === 'ol') {
    const items = Array.from(el.querySelectorAll(':scope > li')).map(li => {
      const r = blockFromElement(li)
      return r ? (Array.isArray(r) ? r : [r]) : []
    })
    return { type: 'list', id, ordered: tag === 'ol', items }
  }
  if (tag === 'li') {
    const children = Array.from(el.childNodes).flatMap(inlineFromNode)
    return { type: 'paragraph', id, children }
  }
  if (tag === 'img') {
    const img = el as HTMLImageElement
    // Prefer the raw attribute so extractArticle can absolutize against sourceUrl
    // (jsdom / browsers resolve .src against the wrong base for string HTML).
    return {
      type: 'image',
      id,
      src: img.getAttribute('src') || img.src,
      alt: img.alt || undefined,
    }
  }
  if (tag === 'figure') {
    const img = el.querySelector('img')
    const cap = el.querySelector('figcaption')
    if (!img) return null
    return {
      type: 'image',
      id,
      src: img.getAttribute('src') || img.src,
      alt: img.alt || undefined,
      caption: cap?.textContent?.trim() || undefined,
    }
  }
  if (tag === 'pre') {
    const code = el.querySelector('code')
    return {
      type: 'code',
      id,
      language: code?.className.match(/language-(\w+)/)?.[1],
      code: (code ?? el).textContent ?? '',
    }
  }
  if (tag === 'hr') {
    return { type: 'divider', id }
  }
  if (tag === 'table') {
    const rows = Array.from(el.querySelectorAll('tr')).map(tr =>
      Array.from(tr.querySelectorAll('th,td')).map(cell =>
        Array.from(cell.childNodes).flatMap(inlineFromNode),
      ),
    )
    return { type: 'table', id, rows }
  }
  // Fallback: descend
  const children = Array.from(el.children).flatMap(c => {
    const r = blockFromElement(c)
    return r ? (Array.isArray(r) ? r : [r]) : []
  })
  return children.length > 0 ? children : null
}

export function htmlToBlocks(html: string): ReadingBlock[] {
  const parser = new DOMParser()
  const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html')
  const root = doc.body.firstElementChild
  if (!root) return []
  return Array.from(root.children).flatMap(c => {
    const r = blockFromElement(c)
    return r ? (Array.isArray(r) ? r : [r]) : []
  })
}
