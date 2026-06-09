export interface SiteRule {
  domain: string
  contentSelector?: string
  removeSelectors?: string[]
  profileId?: string
}

export class SiteRulesStore {
  private rules = new Map<string, SiteRule>()
  upsert(rule: SiteRule) { this.rules.set(rule.domain, rule) }
  get(domain: string): SiteRule | undefined { return this.rules.get(domain) }
  all(): SiteRule[] { return Array.from(this.rules.values()) }
}
