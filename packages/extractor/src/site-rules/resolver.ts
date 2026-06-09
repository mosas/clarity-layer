import type { SiteRule, SiteRulesStore } from './store'

export function resolveRule(url: string, store: SiteRulesStore): SiteRule | undefined {
  try {
    const { hostname } = new URL(url)
    return store.get(hostname) ?? store.get(hostname.replace(/^www\./, ''))
  } catch {
    return undefined
  }
}
