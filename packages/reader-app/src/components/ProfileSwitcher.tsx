import { useEffect } from 'react'
import { PRESET_PROFILES, type ReadingProfile } from '@clarity/core'
import { MY_READING_PROFILE_ID } from '@clarity/storage'
import { useProfileStore } from '../state/profile.store'

const presets = Object.values(PRESET_PROFILES)

export function ProfileSwitcher() {
  const profile = useProfileStore(s => s.profile)
  const savedCustomProfile = useProfileStore(s => s.savedCustomProfile)
  const setProfile = useProfileStore(s => s.setProfile)
  const refreshSavedCustomProfile = useProfileStore(s => s.refreshSavedCustomProfile)

  useEffect(() => {
    setProfile(useProfileStore.getState().profile)
    void refreshSavedCustomProfile()
  }, [setProfile, refreshSavedCustomProfile])

  const customOption: ReadingProfile | null =
    profile.id === MY_READING_PROFILE_ID
      ? profile
      : savedCustomProfile

  const options = customOption ? [...presets, customOption] : presets

  return (
    <nav className="clarity-profile-switcher" aria-label="Profiles">
      {options.map(option => {
        const selected = option.id === profile.id
        return (
          <button
            key={option.id}
            type="button"
            className={selected ? 'clarity-profile-option is-selected' : 'clarity-profile-option'}
            aria-pressed={selected}
            onClick={() => setProfile(option)}
          >
            <span className="clarity-profile-name">{option.name}</span>
            {selected && <span className="clarity-profile-state">当前使用中</span>}
          </button>
        )
      })}
    </nav>
  )
}
