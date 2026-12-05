import type { InlineNode, ReadingBlock } from '@clarity/core'
import { useDocumentStore } from '../state/document.store'

function Inline({ node }: { node: InlineNode }) {
  switch (node.type) {
    case 'text':   return <>{node.text}</>
    case 'strong': return <strong>{node.children.map((c, i) => <Inline key={i} node={c} />)}</strong>
    case 'em':     return <em>{node.children.map((c, i) => <Inline key={i} node={c} />)}</em>
    case 'code':   return <code>{node.text}</code>
    case 'link':   return <a href={node.href}>{node.children.map((c, i) => <Inline key={i} node={c} />)}</a>
  }
}

export function Block({ block }: { block: ReadingBlock }) {
  const current = useDocumentStore(s => s.currentBlockId === block.id)
  const cls = current ? 'clarity-current-block' : undefined

  switch (block.type) {
    case 'heading': {
      const Tag = (`h${block.level}`) as 'h1' | 'h2' | 'h3' | 'h4'
      return <Tag id={block.id} data-block-id={block.id} className={cls}>{block.text}</Tag>
    }
    case 'paragraph':
      return (
        <p id={block.id} data-block-id={block.id} className={cls}>
          {block.children.map((c, i) => <Inline key={i} node={c} />)}
        </p>
      )
    case 'quote':
      return (
        <blockquote id={block.id} data-block-id={block.id} className={cls}>
          {block.blocks.map(b => <Block key={b.id} block={b} />)}
        </blockquote>
      )
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag id={block.id} data-block-id={block.id} className={cls}>
          {block.items.map((item, i) => (
            <li key={i}>{item.map(b => <Block key={b.id} block={b} />)}</li>
          ))}
        </Tag>
      )
    }
    case 'image':
      return (
        <figure id={block.id} data-block-id={block.id} className={cls}>
          <img src={block.src} alt={block.alt ?? ''} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    case 'code':
      return (
        <pre id={block.id} data-block-id={block.id} className={cls}>
          <code>{block.code}</code>
        </pre>
      )
    case 'table':
      return (
        <div id={block.id} data-block-id={block.id} className={cls ? `clarity-table-scroll ${cls}` : 'clarity-table-scroll'}>
          <table>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri}>{row.map((cell, ci) => (
                  <td key={ci}>{cell.map((n, ni) => <Inline key={ni} node={n} />)}</td>
                ))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'divider':
      return <hr id={block.id} data-block-id={block.id} className={cls} />
  }
}
