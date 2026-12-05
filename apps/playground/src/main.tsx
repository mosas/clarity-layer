import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import { PRESET_PROFILES } from '@clarity/core'
import { ReaderView } from '../../../packages/reader-app/src/components/ReaderView'
import { AIChatBar } from '../../../packages/reader-app/src/components/AIChatBar'
import { ProfileSwitcher } from '../../../packages/reader-app/src/components/ProfileSwitcher'
import { AudioControls } from '../../../packages/reader-app/src/components/AudioControls'
import { useDocumentStore } from '../../../packages/reader-app/src/state/document.store'
import { useProfileStore } from '../../../packages/reader-app/src/state/profile.store'
import '../../../packages/reader-app/src/styles/reset.css'
import '../../../packages/reader-app/src/styles/profile.css'
import { SAMPLE_DOCUMENT } from './sample-document'

function Playground() {
  const setDoc = useDocumentStore(s => s.setDoc)
  const setProfile = useProfileStore(s => s.setProfile)

  useEffect(() => {
    setDoc(SAMPLE_DOCUMENT)
    setProfile(PRESET_PROFILES['day-comfort']!)
  }, [setDoc, setProfile])

  return (
    <>
      <ProfileSwitcher />
      <ReaderView />
      <AudioControls />
      <AIChatBar />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<Playground />)
