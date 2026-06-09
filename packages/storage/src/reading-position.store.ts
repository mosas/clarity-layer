import { createStorage, type StorageDriver } from './storage-driver'

const KEY = 'reading-position'

export interface ReadingPosition {
  url: string
  blockId: string
  updatedAt: number
}

export class ReadingPositionStore {
  constructor(private readonly driver: StorageDriver = createStorage()) {}
  async get(url: string): Promise<ReadingPosition | undefined> {
    const all = (await this.driver.get<ReadingPosition[]>(KEY)) ?? []
    return all.find(p => p.url === url)
  }
  async save(pos: ReadingPosition): Promise<void> {
    const all = (await this.driver.get<ReadingPosition[]>(KEY)) ?? []
    const next = [...all.filter(p => p.url !== pos.url), pos]
    await this.driver.set(KEY, next.slice(-200)) // cap
  }
}
