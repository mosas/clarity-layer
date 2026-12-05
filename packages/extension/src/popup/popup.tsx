import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { PRESET_PROFILES, type ReadingProfile } from '@clarity/core'
import { ProfilesStore } from '@clarity/storage'

const store = new ProfilesStore()

type Status = 'idle' | 'working' | 'error'

function Popup() {
  const [active, setActive] = useState<ReadingProfile | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    store.getActive().then(setActive)
  }, [])

  async function openReader() {
    setStatus('working')
    setError(null)
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
      const res = await chrome.runtime.sendMessage({
        type: 'OPEN_READER_FOR_TAB',
        tabId: tab?.id,
      }) as { ok: true } | { ok: false; error: { message: string } }

      if (!res?.ok) {
        setStatus('error')
        setError(res?.error?.message ?? '打开阅读器失败，请重试。')
        return
      }
      // Success: reader tab is open; close the popup.
      window.close()
    } catch {
      setStatus('error')
      setError('与扩展后台通信失败，请重新加载扩展后再试。')
    }
  }

  return (
    <div style={{ padding: 14 }}>
      <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 6 }}>当前 profile</div>
      <div style={{ fontSize: 15, marginBottom: 12 }}>{active?.name ?? '—'}</div>

      <button
        onClick={openReader}
        disabled={status === 'working'}
        style={{
          width: '100%',
          padding: '10px 12px',
          marginBottom: 12,
          borderRadius: 8,
          border: 'none',
          background: status === 'working' ? '#A8B5A0' : '#3D6B4F',
          color: '#fff',
          fontSize: 14,
          fontWeight: 600,
          cursor: status === 'working' ? 'wait' : 'pointer',
        }}
      >
        {status === 'working' ? '正在提取…' : '打开阅读器'}
      </button>

      {error && (
        <div
          role="alert"
          style={{
            marginBottom: 12,
            padding: '8px 10px',
            borderRadius: 8,
            background: '#F8E8E8',
            color: '#8B2E2E',
            fontSize: 12,
            lineHeight: 1.45,
          }}
        >
          <div>{error}</div>
          <button
            onClick={openReader}
            style={{
              marginTop: 8,
              padding: '4px 8px',
              borderRadius: 6,
              border: '1px solid #C97A7A',
              background: '#fff',
              color: '#8B2E2E',
              cursor: 'pointer',
              fontSize: 12,
            }}
          >
            重试
          </button>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
        {Object.values(PRESET_PROFILES).map((p) => (
          <button
            key={p.id}
            onClick={() => store.setActive(p.id).then(() => setActive(p))}
            style={{
              textAlign: 'left',
              padding: '8px 10px',
              borderRadius: 8,
              border: '1px solid #DDD7CB',
              background: 'transparent',
              cursor: 'pointer',
            }}
          >
            {p.name}
          </button>
        ))}
      </div>

      <button
        onClick={() => chrome.runtime.openOptionsPage()}
        style={{
          fontSize: 12,
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          opacity: 0.75,
        }}
      >
        Options →
      </button>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<Popup />)
