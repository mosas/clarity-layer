import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import { extractArticle } from '@clarity/extractor'
import { PRESET_PROFILES } from '@clarity/core'
// We re-mount the reader app's pieces directly so the playground bypasses
// the extension boundary entirely.
import { ReaderView } from '../../../packages/reader-app/src/components/ReaderView'
import { AIChatBar } from '../../../packages/reader-app/src/components/AIChatBar'
import { ProfileSwitcher } from '../../../packages/reader-app/src/components/ProfileSwitcher'
import { AudioControls } from '../../../packages/reader-app/src/components/AudioControls'
import { useDocumentStore } from '../../../packages/reader-app/src/state/document.store'
import { useProfileStore } from '../../../packages/reader-app/src/state/profile.store'
import '../../../packages/reader-app/src/styles/reset.css'
import '../../../packages/reader-app/src/styles/profile.css'

function Playground() {
  const setDoc = useDocumentStore(s => s.setDoc)
  const setProfile = useProfileStore(s => s.setProfile)

  useEffect(() => {
    const sample = document.getElementById('sample-article')
    if (!sample) return
    // Build a synthetic Document from the sample so the extractor can run.
    const doc = new DOMParser().parseFromString(
      `<html><body>${sample.outerHTML}</body></html>`, 'text/html',
    )
    const reading = extractArticle(doc, 'about:playground')
    setDoc(reading)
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
