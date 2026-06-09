import { useState } from 'react'
import { Button } from '@clarity/shared-ui'
import { generatePatch } from '@clarity/ai-controller'
import { useProfileStore } from '../state/profile.store'

/**
 * The AI here is a Profile Controller, not a content chatbot.
 * User says "字大一点" / "the background is too harsh" — we translate that
 * into a ProfilePatch and apply it.
 */
export function AIChatBar() {
  const [text, setText] = useState('')
  const [feedback, setFeedback] = useState<string | null>(null)
  const profile = useProfileStore(s => s.profile)
  const apply = useProfileStore(s => s.applyAdjustedPatch)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return
    const patch = await generatePatch(text, profile)
    apply(patch)
    setFeedback(patch.explanation)
    setText('')
  }

  return (
    <form
      onSubmit={submit}
      style={{
        position: 'fixed', left: 0, right: 0, bottom: 0,
        padding: 12, background: 'rgba(0,0,0,0.06)',
        backdropFilter: 'blur(6px)',
        display: 'flex', flexDirection: 'column', gap: 6,
      }}
    >
      {feedback && (
        <div style={{ fontSize: 13, opacity: 0.85 }}>{feedback}</div>
      )}
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="告诉我你想怎么读：字大一点 / 背景太刺眼 / 眼睛累了 / 晚上模式 / 朗读"
          style={{
            flex: 1, padding: '10px 12px', fontSize: 15,
            border: '1px solid rgba(0,0,0,0.15)', borderRadius: 10,
            background: 'rgba(255,255,255,0.7)',
          }}
        />
        <Button type="submit">调整</Button>
      </div>
    </form>
  )
}
