import { createStorage, type StorageDriver } from './storage-driver'

export interface Highlight {
  id: string
  url: string
  blockId: string
  text: string
  note?: string
  createdAt: number
}

const KEY = 'highlights'

export class HighlightsStore {
  constructor(private readonly driver: StorageDriver = createStorage()) {}
  async all(): Promise<Highlight[]> {
    return (await this.driver.get<Highlight[]>(KEY)) ?? []
  }
  async add(h: Highlight): Promise<void> {
    const list = await this.all()
    await this.driver.set(KEY, [...list, h])
  }
  async remove(id: string): Promise<void> {
    await this.driver.set(KEY, (await this.all()).filter(h => h.id !== id))
  }
}
