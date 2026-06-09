import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { PRESET_PROFILES, type ReadingProfile } from '@clarity/core'
import { ProfilesStore } from '@clarity/storage'

const store = new ProfilesStore()

function Popup() {
  const [active, setActive] = useState<ReadingProfile | null>(null)
  useEffect(() => { store.getActive().then(setActive) }, [])

  return (
    <div style={{ padding: 14 }}>
      <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 6 }}>当前 profile</div>
      <div style={{ fontSize: 15, marginBottom: 12 }}>{active?.name ?? '—'}</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
        {Object.values(PRESET_PROFILES).map(p => (
          <button
            key={p.id}
            onClick={() => store.setActive(p.id).then(() => setActive(p))}
            style={{
              textAlign: 'left', padding: '8px 10px', borderRadius: 8,
              border: '1px solid #DDD7CB', background: 'transparent', cursor: 'pointer',
            }}
          >{p.name}</button>
        ))}
      </div>

      <button
        onClick={() => chrome.runtime.openOptionsPage()}
        style={{ fontSize: 12, background: 'transparent', border: 'none', cursor: 'pointer', opacity: 0.75 }}
      >Options →</button>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<Popup />)
