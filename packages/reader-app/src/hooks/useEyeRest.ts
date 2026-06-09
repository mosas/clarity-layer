import { useEffect, useState } from 'react'
import { EyeRestTimer } from '@clarity/audio'
import { useProfileStore } from '../state/profile.store'

export function useEyeRest() {
  const minutes = useProfileStore(s => s.profile.behavior.breakReminderMinutes)
  const [resting, setResting] = useState(false)

  useEffect(() => {
    const timer = new EyeRestTimer(minutes, () => setResting(true))
    timer.start()
    return () => timer.stop()
  }, [minutes])

  return { resting, dismiss: () => setResting(false) }
}
