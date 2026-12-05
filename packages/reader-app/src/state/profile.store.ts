import { create } from 'zustand'
import {
  type ReadingProfile,
  type ProfilePatch,
  profileToCssVariables,
  PRESET_PROFILES,
} from '@clarity/core'
import { applyPatch } from '@clarity/ai-controller'

let styleEl: HTMLStyleElement | null = null
function injectProfileCss(profile: ReadingProfile) {
  if (typeof document === 'undefined') return
  if (!styleEl || !styleEl.isConnected) {
    styleEl = document.createElement('style')
    styleEl.dataset.clarity = 'profile'
    document.head.appendChild(styleEl)
  }
  // One update on :root. Blocks keep using the variables; they are not restyled.
  styleEl.textContent = profileToCssVariables(profile)
}

interface ProfileState {
  profile: ReadingProfile
  setProfile: (p: ReadingProfile) => void
  applyAdjustedPatch: (patch: ProfilePatch) => void
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: PRESET_PROFILES['day-comfort']!,
  setProfile: (profile) => {
    injectProfileCss(profile)
    set({ profile })
  },
  applyAdjustedPatch: (patch) => {
    const next = applyPatch(get().profile, patch)
    injectProfileCss(next)
    set({ profile: next })
  },
}))
