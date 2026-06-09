import { Button, Slider } from '@clarity/shared-ui'
import { useAudioStore } from '../state/audio.store'
import { useTTS } from '../hooks/useTTS'
import { useProfileStore } from '../state/profile.store'

export function AudioControls() {
  const enabled = useProfileStore(s => s.profile.audio.enabled)
  const queue = useTTS()
  const playing = useAudioStore(s => s.playing)
  const setPlaying = useAudioStore(s => s.setPlaying)
  const rate = useAudioStore(s => s.rate)
  const setRate = useAudioStore(s => s.setRate)

  if (!enabled || !queue) return null

  return (
    <div style={{
      position: 'fixed', right: 24, bottom: 96,
      display: 'flex', gap: 8, alignItems: 'center',
      padding: 10, borderRadius: 12,
      background: 'rgba(0,0,0,0.05)', backdropFilter: 'blur(4px)',
    }}>
      <Button
        size="sm"
        onClick={() => {
          if (playing) { queue.pause(); setPlaying(false) }
          else         { queue.play();  setPlaying(true)  }
        }}
      >
        {playing ? '暂停' : '朗读'}
      </Button>
      <Button size="sm" variant="ghost" onClick={() => queue.skip()}>下一段</Button>
      <Slider
        min={0.7}
        max={1.5}
        step={0.05}
        value={rate}
        onChange={(e) => setRate(parseFloat(e.target.value))}
      />
    </div>
  )
}
