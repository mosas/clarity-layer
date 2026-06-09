import { PRESET_PROFILES } from '@clarity/core'
import { Button } from '@clarity/shared-ui'
import { useProfileStore } from '../state/profile.store'

export function ProfileSwitcher() {
  const active = useProfileStore(s => s.profile.id)
  const setProfile = useProfileStore(s => s.setProfile)

  return (
    <div style={{
      position: 'fixed', top: 16, right: 16,
      display: 'flex', gap: 6, zIndex: 10,
    }}>
      {Object.values(PRESET_PROFILES).map(p => (
        <Button
          key={p.id}
          size="sm"
          variant={p.id === active ? 'primary' : 'ghost'}
          onClick={() => setProfile(p)}
          title={p.name}
        >
          {p.name.split('/')[0]?.trim()}
        </Button>
      ))}
    </div>
  )
}
