import { create } from 'zustand'
import {
  type ReadingProfile,
  type ProfilePatch,
  type ComfortControlName,
  profileToCssVariables,
  PRESET_PROFILES,
  DEFAULT_PROFILE_ID,
  buildPatchFromComfortControl,
  validatePatch,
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
  undo: ReadingProfile[]
  undoControl: ComfortControlName | null
  setProfile: (p: ReadingProfile) => void
  applyAdjustedPatch: (patch: ProfilePatch) => void
  previewComfort: (control: ComfortControlName, value: number) => string
  undoComfort: () => string | null
  resetComfort: () => string
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: PRESET_PROFILES['day-comfort']!,
  undo: [],
  undoControl: null,
  setProfile: (profile) => {
    injectProfileCss(profile)
    set({ profile, undo: [], undoControl: null })
  },
  applyAdjustedPatch: (patch) => {
    const next = applyPatch(get().profile, patch)
    injectProfileCss(next)
    set({ profile: next })
  },
  previewComfort: (control, value) => {
    const current = get().profile
    const patch = buildPatchFromComfortControl(control, value, current)
    const validation = validatePatch(patch, current)
    const next = applyPatch(current, validation.adjustedPatch)
    const sameGesture = get().undoControl === control && get().undo.length > 0
    set({
      profile: next,
      undo: sameGesture ? get().undo : [...get().undo, current],
      undoControl: control,
    })
    injectProfileCss(next)
    return validation.adjustedPatch.explanation
  },
  undoComfort: () => {
    const stack = get().undo
    const previous = stack[stack.length - 1]
    if (!previous) return null
    set({ profile: previous, undo: stack.slice(0, -1), undoControl: null })
    injectProfileCss(previous)
    return '已撤回刚才的调整。'
  },
  resetComfort: () => {
    const current = get().profile
    const baseline = PRESET_PROFILES[current.id] ?? PRESET_PROFILES[DEFAULT_PROFILE_ID]!
    if (current !== baseline) {
      set({
        profile: baseline,
        undo: [...get().undo, current],
        undoControl: null,
      })
      injectProfileCss(baseline)
    }
    return '已恢复默认。'
  },
}))

injectProfileCss(useProfileStore.getState().profile)
