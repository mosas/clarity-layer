import { PRESET_PROFILES } from '@clarity/core'
import { afterEach, describe, expect, it } from 'vitest'
import {
  MY_READING_PROFILE_ID,
  MY_READING_PROFILE_NAME,
  ProfilesStore,
  createProfileStorage,
  loadSavedReadingProfile,
  resetSavedReadingProfile,
  saveMyReadingProfile,
  setActiveReadingProfile,
  type StorageDriver,
} from '@clarity/storage'

function memoryDriver() {
  const mem = new Map<string, unknown>()
  const driver: StorageDriver = {
    async get<T>(key: string) {
      return mem.get(key) as T | undefined
    },
    async set<T>(key: string, value: T) {
      mem.set(key, value)
    },
    async remove(key: string) {
      mem.delete(key)
    },
  }
  return { driver, keys: () => [...mem.keys()] }
}

describe('profile storage', () => {
  const originalFetch = globalThis.fetch

  afterEach(async () => {
    globalThis.fetch = originalFetch
    await resetSavedReadingProfile('day-comfort')
  })

  it('saves a tuned profile on the local profiles keys and restores it by active id', async () => {
    const network: string[] = []
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      network.push(String(input))
      throw new Error('network')
    }) as typeof fetch

    const source = PRESET_PROFILES['day-comfort']!
    const tuned = {
      ...source,
      typography: { ...source.typography, fontSize: 30 },
    }
    const { driver, keys } = memoryDriver()
    const profiles = new ProfilesStore(driver)
    const storage = createProfileStorage(profiles)

    const saved = await storage.saveMyReadingProfile(tuned)

    expect(saved.id).toBe(MY_READING_PROFILE_ID)
    expect(saved.name).toBe(MY_READING_PROFILE_NAME)
    expect(saved.builtIn).toBe(false)
    expect(saved.typography.fontSize).toBe(30)
    expect(tuned.id).toBe('day-comfort')
    expect(tuned.builtIn).toBe(true)
    expect(source.id).toBe('day-comfort')
    tuned.typography.fontSize = 18
    expect((await storage.loadSavedReadingProfile())?.typography.fontSize).toBe(30)
    expect(keys().sort()).toEqual(['profile.active', 'profiles'])
    expect(network).toEqual([])

    await storage.setActiveReadingProfile('evening-soft-dark')
    expect(await storage.loadSavedReadingProfile()).toBeNull()
    expect((await profiles.getActive()).id).toBe('evening-soft-dark')

    await storage.resetSavedReadingProfile('evening-soft-dark')
    expect(await storage.loadSavedReadingProfile()).toBeNull()
    expect((await profiles.getActive()).id).toBe('evening-soft-dark')
    expect(await driver.get('profiles')).toEqual([])

    await storage.saveMyReadingProfile(tuned)
    await storage.resetSavedReadingProfile('not-a-preset')
    expect(await storage.loadSavedReadingProfile()).toBeNull()
    expect((await profiles.getActive()).id).toBe('day-comfort')
  })

  it('round-trips the shared local profile store', async () => {
    const source = PRESET_PROFILES['middle-age-large-print']!
    const saved = await saveMyReadingProfile(source)

    expect(saved.id).toBe('my-reading-profile')
    expect(saved.builtIn).toBe(false)
    expect(saved.typography).toEqual(source.typography)
    expect((await loadSavedReadingProfile())?.id).toBe(MY_READING_PROFILE_ID)

    await setActiveReadingProfile('day-comfort')
    expect(await loadSavedReadingProfile()).toBeNull()
  })
})
