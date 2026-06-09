import { useEffect } from 'react'
import { ReaderView } from './components/ReaderView'
import { AIChatBar } from './components/AIChatBar'
import { ProfileSwitcher } from './components/ProfileSwitcher'
import { AudioControls } from './components/AudioControls'
import { useDocumentStore } from './state/document.store'
import { useProfileStore } from './state/profile.store'
import { PRESET_PROFILES } from '@clarity/core'

const DEMO_DOC = {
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

export function App() {
  const setDoc = useDocumentStore(s => s.setDoc)
  const setProfile = useProfileStore(s => s.setProfile)

  useEffect(() => {
    // In production the extension hands us a document via postMessage.
    // For dev/standalone we mount a demo doc + the default profile.
    setDoc(DEMO_DOC)
    setProfile(PRESET_PROFILES['day-comfort']!)
  }, [setDoc, setProfile])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--clarity-bg)' }}>
      <ProfileSwitcher />
      <ReaderView />
      <AudioControls />
      <AIChatBar />
    </div>
  )
}
