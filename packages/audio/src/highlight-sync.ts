type Listener<T> = (payload: T) => void

/**
 * Tiny pub/sub for "current reading block changed" events. The reader-app
 * subscribes to scroll-and-highlight off this.
 */
export class HighlightSync {
  private listeners: Array<Listener<{ blockId: string }>> = []
  emit(blockId: string) { this.listeners.forEach(cb => cb({ blockId })) }
  on(cb: Listener<{ blockId: string }>) { this.listeners.push(cb) }
}
