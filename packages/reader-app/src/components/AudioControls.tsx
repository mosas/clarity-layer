import { useEffect } from 'react'
import '../styles/reader-chrome.css'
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

  useEffect(() => {
    if (enabled || !playing) return
    queue?.pause()
    setPlaying(false)
  }, [enabled, playing, queue, setPlaying])

  if (!enabled || !queue) return null

  return (
    <div className="clarity-audio-controls" aria-label="听读控制">
      <button
        type="button"
        onClick={() => {
          if (playing) { queue.pause(); setPlaying(false) }
          else         { queue.play();  setPlaying(true)  }
        }}
      >
        {playing ? '暂停' : '朗读'}
      </button>
      <button
        type="button"
        className="clarity-audio-ghost"
        onClick={() => queue.skip()}
      >
        下一段
      </button>
      <label className="clarity-audio-rate">
        <span>语速</span>
        <input
          type="range"
          min={0.7}
          max={1.5}
          step={0.05}
          value={rate}
          aria-label="语速"
          onChange={(e) => setRate(parseFloat(e.target.value))}
        />
      </label>
    </div>
  )
}
