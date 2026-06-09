import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { ProfilesStore, SiteRulesStore } from '@clarity/storage'

const profiles = new ProfilesStore()
const rules = new SiteRulesStore()

const SENSITIVE_DEFAULTS = [
  'bank', 'banking', 'paypal.com', 'health', 'patient', 'gov',
]

function Options() {
  const [aiKey, setAiKey] = useState('')
  const [blocked, setBlocked] = useState<string[]>(SENSITIVE_DEFAULTS)

  useEffect(() => {
    rules.all().then(r => {
      const list = r.filter(x => x.blockAI).map(x => x.domain)
      if (list.length) setBlocked(list)
    })
  }, [])

  return (
    <div>
      <h1>Clarity Layer</h1>
      <p style={{ opacity: 0.75 }}>
        Accessibility belongs to the user. Profiles, site rules, and reading
        positions are stored locally on this device.
      </p>

      <h2>AI provider (optional)</h2>
      <p style={{ fontSize: 14, opacity: 0.75 }}>
        Leave blank to use rule-based intent only. Your key is stored locally.
      </p>
      <input
        value={aiKey}
        onChange={(e) => setAiKey(e.target.value)}
        placeholder="sk-..."
        style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #DDD7CB' }}
      />

      <h2>Sensitive-site blocklist</h2>
      <p style={{ fontSize: 14, opacity: 0.75 }}>
        AI features are always off on these domains.
      </p>
      <textarea
        value={blocked.join('\n')}
        onChange={(e) => setBlocked(e.target.value.split(/\n+/).filter(Boolean))}
        rows={6}
        style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #DDD7CB', fontFamily: 'monospace' }}
      />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<Options />)
