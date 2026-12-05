import { useEffect, useState } from 'react'
import { EyeRestTimer } from '@clarity/audio'
import { useProfileStore } from '../state/profile.store'

export function useEyeRest() {
  const minutes = useProfileStore(s => s.profile.behavior.breakReminderMinutes)
  const eyeRestMode = useProfileStore(s => s.profile.audio.eyeRestMode)
  const [resting, setResting] = useState(false)

  useEffect(() => {
    if (!eyeRestMode) {
      setResting(false)
      return
    }
    const timer = new EyeRestTimer(minutes, () => setResting(true))
    timer.start()
    return () => timer.stop()
  }, [minutes, eyeRestMode])

  return {
    resting: eyeRestMode && resting,
    dismiss: () => setResting(false),
  }
}
