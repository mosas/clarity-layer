import { useMemo } from 'react'
import { TTSQueue, WebSpeechDriver } from '@clarity/audio'
import { useDocumentStore } from '../state/document.store'
import { useProfileStore } from '../state/profile.store'

export function useTTS() {
  const doc = useDocumentStore(s => s.doc)
  const setCurrent = useDocumentStore(s => s.setCurrentBlockId)
  const rate = useProfileStore(s => s.profile.audio.rate)
  const lang = useProfileStore(s => s.profile.language)

  return useMemo(() => {
    if (!doc) return null
    const driver = new WebSpeechDriver()
    const queue = new TTSQueue(driver, doc.blocks, {
      rate,
      lang: lang === 'auto' ? doc.meta.language : lang,
    })
    queue.on('blockChange', ({ blockId }) => setCurrent(blockId))
    return queue
  }, [doc, rate, lang, setCurrent])
}
