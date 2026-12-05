import {
  DEFAULT_PROFILE_ID,
  PRESET_PROFILES,
  type ReadingProfile,
} from '@clarity/core'
import { ProfilesStore } from './profiles.store'

/** Stable local id for the user's saved reading profile. Not a built-in preset. */
export const MY_READING_PROFILE_ID = 'my-reading-profile'

export const MY_READING_PROFILE_NAME = '我的阅读方式'

export interface ProfileStorage {
  saveMyReadingProfile(profile: ReadingProfile): Promise<ReadingProfile>
  loadSavedReadingProfile(): Promise<ReadingProfile | null>
  setActiveReadingProfile(id: string): Promise<void>
  resetSavedReadingProfile(presetId?: string): Promise<void>
}

let sharedProfiles: ProfilesStore | undefined

function defaultProfiles(): ProfilesStore {
  sharedProfiles ??= new ProfilesStore()
  return sharedProfiles
}

function cloneProfile(profile: ReadingProfile): ReadingProfile {
  return JSON.parse(JSON.stringify(profile)) as ReadingProfile
}

function toMyReadingProfile(profile: ReadingProfile): ReadingProfile {
  return {
    ...cloneProfile(profile),
    id: MY_READING_PROFILE_ID,
    name: MY_READING_PROFILE_NAME,
    builtIn: false,
  }
}

/**
 * Local profile persistence. Uses ProfilesStore, whose keys live in the
 * `clarity` namespace (`profiles`, `profile.active`). No network.
 */
export function createProfileStorage(store: ProfilesStore = defaultProfiles()): ProfileStorage {
  return {
    async saveMyReadingProfile(profile) {
      const saved = toMyReadingProfile(profile)
      // Store a separate copy so later edits to the returned profile
      // do not rewrite the saved snapshot.
      await store.save(cloneProfile(saved))
      await store.setActive(saved.id)
      return saved
    },
    async loadSavedReadingProfile() {
      const active = await store.getActive()
      return active.id === MY_READING_PROFILE_ID ? cloneProfile(active) : null
    },
    async setActiveReadingProfile(id) {
      await store.setActive(id)
    },
    async resetSavedReadingProfile(presetId = DEFAULT_PROFILE_ID) {
      await store.remove(MY_READING_PROFILE_ID)
      const id = PRESET_PROFILES[presetId] ? presetId : DEFAULT_PROFILE_ID
      await store.setActive(id)
    },
  }
}

let shared: ProfileStorage | undefined

function sharedStorage(): ProfileStorage {
  shared ??= createProfileStorage()
  return shared
}

export function saveMyReadingProfile(profile: ReadingProfile): Promise<ReadingProfile> {
  return sharedStorage().saveMyReadingProfile(profile)
}

export function loadSavedReadingProfile(): Promise<ReadingProfile | null> {
  return sharedStorage().loadSavedReadingProfile()
}

export function setActiveReadingProfile(id: string): Promise<void> {
  return sharedStorage().setActiveReadingProfile(id)
}

export function resetSavedReadingProfile(presetId?: string): Promise<void> {
  return sharedStorage().resetSavedReadingProfile(presetId)
}
