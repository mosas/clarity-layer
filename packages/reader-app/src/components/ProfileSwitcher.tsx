import { useEffect } from 'react'
import { PRESET_PROFILES } from '@clarity/core'
import { useProfileStore } from '../state/profile.store'

const presets = Object.values(PRESET_PROFILES)

export function ProfileSwitcher() {
  const profile = useProfileStore(s => s.profile)
  const setProfile = useProfileStore(s => s.setProfile)

  useEffect(() => {
    setProfile(useProfileStore.getState().profile)
  }, [setProfile])

  return (
    <nav className="clarity-profile-switcher" aria-label="Profiles">
      {presets.map(preset => {
        const selected = preset.id === profile.id
        return (
          <button
            key={preset.id}
            type="button"
            className={selected ? 'clarity-profile-option is-selected' : 'clarity-profile-option'}
            aria-pressed={selected}
            onClick={() => setProfile(preset)}
          >
            <span className="clarity-profile-name">{preset.name}</span>
            {selected && <span className="clarity-profile-state">当前使用中</span>}
          </button>
        )
      })}
    </nav>
  )
}
