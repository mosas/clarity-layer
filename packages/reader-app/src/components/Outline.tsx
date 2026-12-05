import '../styles/reader-chrome.css'
import { useDocumentStore } from '../state/document.store'
import { useProfileStore } from '../state/profile.store'

export function Outline() {
  const doc = useDocumentStore(s => s.doc)
  const show = useProfileStore(s => s.profile.layout.showOutline)
  if (!doc || !show) return null

  const headings = doc.blocks.filter(b => b.type === 'heading')
  if (headings.length === 0) return null

  return (
    <nav className="clarity-outline" aria-label="大纲">
      <ul>
        {headings.map(h => h.type === 'heading' && (
          <li
            key={h.id}
            style={{ paddingLeft: `${(h.level - 1) * 0.65}rem` }}
          >
            <a href={`#${h.id}`}>{h.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
