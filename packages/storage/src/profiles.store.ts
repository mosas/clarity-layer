import type { ReadingProfile } from '@clarity/core'
import { PRESET_PROFILES, DEFAULT_PROFILE_ID } from '@clarity/core'
import { createStorage, type StorageDriver } from './storage-driver'

const PROFILES_KEY = 'profiles'
const ACTIVE_KEY = 'profile.active'

export class ProfilesStore {
  constructor(private readonly driver: StorageDriver = createStorage()) {}

  async list(): Promise<ReadingProfile[]> {
    const custom = (await this.driver.get<ReadingProfile[]>(PROFILES_KEY)) ?? []
    return [...Object.values(PRESET_PROFILES), ...custom]
  }

  async save(profile: ReadingProfile): Promise<void> {
    if (profile.builtIn) return
    const custom = (await this.driver.get<ReadingProfile[]>(PROFILES_KEY)) ?? []
    const next = [...custom.filter(p => p.id !== profile.id), profile]
    await this.driver.set(PROFILES_KEY, next)
  }

  async remove(id: string): Promise<void> {
    const custom = (await this.driver.get<ReadingProfile[]>(PROFILES_KEY)) ?? []
    await this.driver.set(PROFILES_KEY, custom.filter(p => p.id !== id))
  }

  async getActive(): Promise<ReadingProfile> {
    const id = (await this.driver.get<string>(ACTIVE_KEY)) ?? DEFAULT_PROFILE_ID
    const all = await this.list()
    return all.find(p => p.id === id) ?? PRESET_PROFILES[DEFAULT_PROFILE_ID]!
  }

  async setActive(id: string): Promise<void> {
    await this.driver.set(ACTIVE_KEY, id)
  }
}
