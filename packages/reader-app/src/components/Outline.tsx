import { useDocumentStore } from '../state/document.store'
import { useProfileStore } from '../state/profile.store'

export function Outline() {
  const doc = useDocumentStore(s => s.doc)
  const show = useProfileStore(s => s.profile.layout.showOutline)
  if (!doc || !show) return null

  const headings = doc.blocks.filter(b => b.type === 'heading')
  if (headings.length === 0) return null

  return (
    <nav
      aria-label="Outline"
      style={{
        position: 'fixed',
        top: 64,
        left: 24,
        maxWidth: 220,
        fontSize: 13,
        opacity: 0.85,
      }}
    >
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {headings.map(h => h.type === 'heading' && (
          <li key={h.id} style={{ paddingLeft: (h.level - 1) * 10, margin: '4px 0' }}>
            <a href={`#${h.id}`}>{h.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
