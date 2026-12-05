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
import {
  createProfileStorage,
  MY_READING_PROFILE_ID,
  ProfilesStore,
} from '@clarity/storage'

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

let writes: Promise<void> = Promise.resolve()
let hydrationToken = 0
let profileHydrated = false
/** Bumped when save/reset commits a custom-style snapshot, so a stale refresh cannot overwrite it. */
let savedCustomGeneration = 0

function track(work: Promise<unknown>) {
  writes = writes.then(() => work).then(() => undefined, () => undefined)
}

const profiles = new ProfilesStore()
const storage = createProfileStorage(profiles)

function cloneProfile(profile: ReadingProfile): ReadingProfile {
  return JSON.parse(JSON.stringify(profile)) as ReadingProfile
}

/** Saved custom style from local storage, whether or not it is active. */
async function readStoredCustomProfile(): Promise<ReadingProfile | null> {
  const all = await profiles.list()
  const custom = all.find(p => p.id === MY_READING_PROFILE_ID && !p.builtIn)
  return custom ? cloneProfile(custom) : null
}

/** Day comfort is the boot default, and a missing active key looks the same. */
async function profileToRestore(): Promise<ReadingProfile | null> {
  const active = await profiles.getActive()
  if (active.id === DEFAULT_PROFILE_ID) return null
  return active
}

export function waitForProfileWrites(): Promise<void> {
  return writes
}

interface ProfileState {
  profile: ReadingProfile
  originId: string
  /** Last saved 「我的阅读方式」, or null when none is stored. */
  savedCustomProfile: ReadingProfile | null
  undo: ReadingProfile[]
  undoControl: ComfortControlName | null
  setProfile: (p: ReadingProfile) => void
  applyAdjustedPatch: (patch: ProfilePatch) => void
  previewComfort: (control: ComfortControlName, value: number) => string
  undoComfort: () => string | null
  resetComfort: () => string
  saveReadingProfile: () => Promise<string>
  rehydrateReadingProfile: () => Promise<ReadingProfile | null>
  refreshSavedCustomProfile: () => Promise<ReadingProfile | null>
}

function remember(profile: ReadingProfile) {
  const originId = profile.builtIn ? profile.id : useProfileStore.getState().originId
  injectProfileCss(profile)
  useProfileStore.setState({
    profile,
    originId,
    undo: [],
    undoControl: null,
  })
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: PRESET_PROFILES['day-comfort']!,
  originId: DEFAULT_PROFILE_ID,
  savedCustomProfile: null,
  undo: [],
  undoControl: null,
  setProfile: (profile) => {
    const automaticDefault = profile.builtIn && profile.id === DEFAULT_PROFILE_ID
    if (!profileHydrated && automaticDefault) {
      const token = ++hydrationToken
      const generation = savedCustomGeneration
      remember(profile)
      const work = Promise.all([profileToRestore(), readStoredCustomProfile()]).then(([saved, custom]) => {
        if (token !== hydrationToken) return
        profileHydrated = true
        if (generation === savedCustomGeneration) {
          set({ savedCustomProfile: custom })
        }
        if (saved) remember(saved)
      })
      track(work)
      return
    }
    hydrationToken += 1
    profileHydrated = true
    remember(profile)
    track(storage.setActiveReadingProfile(profile.id))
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
    const baseline = PRESET_PROFILES[current.id]
      ?? PRESET_PROFILES[get().originId]
      ?? PRESET_PROFILES[DEFAULT_PROFILE_ID]!
    savedCustomGeneration += 1
    if (current !== baseline) {
      set({
        profile: baseline,
        originId: baseline.id,
        undo: [...get().undo, current],
        undoControl: null,
        savedCustomProfile: null,
      })
      injectProfileCss(baseline)
    } else {
      set({ savedCustomProfile: null })
    }
    track(storage.resetSavedReadingProfile(baseline.id))
    return '已恢复默认。'
  },
  saveReadingProfile: () => {
    const work = (async () => {
      const saved = await storage.saveMyReadingProfile(get().profile)
      savedCustomGeneration += 1
      set({ profile: saved, savedCustomProfile: cloneProfile(saved) })
      injectProfileCss(saved)
      return '已保存'
    })()
    track(work)
    return work
  },
  rehydrateReadingProfile: async () => {
    const generation = savedCustomGeneration
    const [saved, custom] = await Promise.all([
      profileToRestore(),
      readStoredCustomProfile(),
    ])
    profileHydrated = true
    if (generation === savedCustomGeneration) {
      set({ savedCustomProfile: custom })
    }
    if (saved) remember(saved)
    return saved
  },
  refreshSavedCustomProfile: () => {
    const generation = savedCustomGeneration
    const work = (async () => {
      const custom = await readStoredCustomProfile()
      if (generation !== savedCustomGeneration) {
        return get().savedCustomProfile
      }
      set({ savedCustomProfile: custom })
      return custom
    })()
    track(work)
    return work
  },
}))

injectProfileCss(useProfileStore.getState().profile)
