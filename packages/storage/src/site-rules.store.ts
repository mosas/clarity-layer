import { createStorage, type StorageDriver } from './storage-driver'

export interface SiteRule {
  domain: string
  profileId?: string
  contentSelector?: string
  removeSelectors?: string[]
  blockAI?: boolean
}

const KEY = 'site-rules'

export class SiteRulesStore {
  constructor(private readonly driver: StorageDriver = createStorage()) {}
  async all(): Promise<SiteRule[]> {
    return (await this.driver.get<SiteRule[]>(KEY)) ?? []
  }
  async get(domain: string): Promise<SiteRule | undefined> {
    return (await this.all()).find(r => r.domain === domain)
  }
  async upsert(rule: SiteRule): Promise<void> {
    const rules = (await this.all()).filter(r => r.domain !== rule.domain)
    await this.driver.set(KEY, [...rules, rule])
  }
  async remove(domain: string): Promise<void> {
    await this.driver.set(KEY, (await this.all()).filter(r => r.domain !== domain))
  }
}
