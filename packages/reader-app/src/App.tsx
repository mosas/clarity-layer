import { useEffect, useState } from 'react'
import { ReaderView } from './components/ReaderView'
import { AIChatBar } from './components/AIChatBar'
import { ProfileSwitcher } from './components/ProfileSwitcher'
import { AudioControls } from './components/AudioControls'
import { useDocumentStore } from './state/document.store'
import { useProfileStore } from './state/profile.store'
import { PRESET_PROFILES, type ReadingDocument } from '@clarity/core'

const DEMO_DOC: ReadingDocument = {
  meta: {
    title: '欢迎使用 Clarity Layer',
    sourceUrl: 'about:demo',
    language: 'zh',
  },
  blocks: [
    { type: 'heading' as const, level: 1 as const, id: 'h1', text: '欢迎使用 Clarity Layer' },
    { type: 'paragraph' as const, id: 'p1', children: [
      { type: 'text' as const, text: '这是一个可被你说话调整的阅读环境。试试在下方输入：“字大一点”、“背景太刺眼”、“我眼睛累了”。' },
    ]},
    { type: 'heading' as const, level: 2 as const, id: 'h2', text: 'What changes here' },
    { type: 'paragraph' as const, id: 'p2', children: [
      { type: 'text' as const, text: 'The reader renders only through --clarity-* CSS variables, so an AI patch becomes a single style update.' },
    ]},
  ],
}

const DOCUMENT_TIMEOUT_MS = 4000

/**
 * Load a ReadingDocument handed off by the extension bootstrap via
 * window.postMessage. The reader package never calls chrome.* (AGENTS.md).
 */
function requestExtensionDocument(docKey: string): Promise<ReadingDocument> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      cleanup()
      reject(new Error('加载超时，请回到原网页重新打开阅读器。'))
    }, DOCUMENT_TIMEOUT_MS)

    function onMessage(event: MessageEvent) {
      if (event.source !== window) return
      const data = event.data
      if (!data || typeof data !== 'object') return
      if (data.type === 'CLARITY_DOCUMENT' && data.doc) {
        cleanup()
        resolve(data.doc as ReadingDocument)
      } else if (data.type === 'CLARITY_DOCUMENT_ERROR') {
        cleanup()
        reject(new Error(String(data.message || '加载文章失败。')))
      }
    }

    function cleanup() {
      window.clearTimeout(timer)
      window.removeEventListener('message', onMessage)
    }

    window.addEventListener('message', onMessage)
    window.postMessage({ type: 'CLARITY_REQUEST_DOCUMENT', docKey }, '*')
  })
}

export function App() {
  const setDoc = useDocumentStore(s => s.setDoc)
  const setProfile = useProfileStore(s => s.setProfile)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const docKey = params.get('docKey')
    const errorParam = params.get('error')

    setProfile(PRESET_PROFILES['day-comfort']!)

    if (errorParam) {
      setLoadError(errorParam)
      setReady(true)
      return
    }

    if (!docKey) {
      // Playground / standalone: keep the demo loop (profiles, tuner, listen).
      setDoc(DEMO_DOC)
      setReady(true)
      return
    }

    let cancelled = false
    requestExtensionDocument(docKey)
      .then((doc) => {
        if (cancelled) return
        setDoc(doc)
        setReady(true)
      })
      .catch((err: Error) => {
        if (cancelled) return
        setLoadError(err.message || '加载文章失败，请重试。')
        setReady(true)
      })

    return () => {
      cancelled = true
    }
  }, [setDoc, setProfile])

  if (!ready) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'var(--clarity-bg, #F7F3EA)',
        color: 'var(--clarity-fg, #2A2A2A)',
        fontFamily: 'system-ui, sans-serif',
      }}>
        正在打开阅读器…
      </div>
    )
  }

  if (loadError) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'var(--clarity-bg, #F7F3EA)',
        color: 'var(--clarity-fg, #2A2A2A)',
        fontFamily: 'system-ui, sans-serif',
        padding: 24,
      }}>
        <div style={{ maxWidth: 420, textAlign: 'center' }}>
          <h1 style={{ fontSize: 20, marginBottom: 12 }}>无法打开这篇文章</h1>
          <p style={{ lineHeight: 1.6, marginBottom: 16 }}>{loadError}</p>
          <p style={{ fontSize: 13, opacity: 0.75 }}>
            请回到原网页，点击扩展图标里的「打开阅读器」重试。
          </p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--clarity-bg)' }}>
      <ProfileSwitcher />
      <ReaderView />
      <AudioControls />
      <AIChatBar />
    </div>
  )
}
