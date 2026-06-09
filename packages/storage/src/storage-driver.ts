export interface StorageDriver {
  get<T>(key: string): Promise<T | undefined>
  set<T>(key: string, value: T): Promise<void>
  remove(key: string): Promise<void>
}

declare const chrome: undefined | {
  storage?: {
    local?: {
      get(keys: string[], cb: (items: Record<string, unknown>) => void): void
      set(items: Record<string, unknown>, cb: () => void): void
      remove(keys: string[], cb: () => void): void
    }
  }
}

/**
 * Picks chrome.storage.local in an extension context, localStorage in a tab,
 * an in-memory map otherwise (tests, SSR).
 */
export function createStorage(namespace = 'clarity'): StorageDriver {
  const k = (key: string) => `${namespace}:${key}`

  if (typeof chrome !== 'undefined' && chrome?.storage?.local) {
    const c = chrome.storage.local
    return {
      get: <T>(key: string) => new Promise<T | undefined>(res =>
        c.get([k(key)], items => res(items[k(key)] as T | undefined))),
      set: <T>(key: string, value: T) => new Promise<void>(res =>
        c.set({ [k(key)]: value }, () => res())),
      remove: (key: string) => new Promise<void>(res =>
        c.remove([k(key)], () => res())),
    }
  }

  if (typeof window !== 'undefined' && window.localStorage) {
    return {
      async get<T>(key: string) {
        const raw = window.localStorage.getItem(k(key))
        return raw ? (JSON.parse(raw) as T) : undefined
      },
      async set<T>(key: string, value: T) {
        window.localStorage.setItem(k(key), JSON.stringify(value))
      },
      async remove(key: string) {
        window.localStorage.removeItem(k(key))
      },
    }
  }

  const mem = new Map<string, unknown>()
  return {
    async get<T>(key: string) { return mem.get(k(key)) as T | undefined },
    async set<T>(key: string, value: T) { mem.set(k(key), value) },
    async remove(key: string) { mem.delete(k(key)) },
  }
}
