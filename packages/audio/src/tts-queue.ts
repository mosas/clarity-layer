import type { ReadingBlock } from '@clarity/core'
import { WebSpeechDriver } from './web-speech-driver'

type Listener<T> = (payload: T) => void

/**
 * Paragraph-level queue. Skips images, code, dividers; reads images via alt
 * if present; emits `blockChange` so the renderer can highlight + scroll.
 */
export class TTSQueue {
  private index = 0
  private playing = false
  private blockChangeListeners: Array<Listener<{ blockId: string }>> = []
  private finishListeners: Array<Listener<void>> = []

  constructor(
    private readonly driver: WebSpeechDriver,
    private readonly blocks: ReadingBlock[],
    private readonly opts: { rate?: number; lang?: string } = {},
  ) {
    this.driver.onEnd(() => this.advance())
  }

  on(event: 'blockChange', cb: Listener<{ blockId: string }>): void
  on(event: 'finish', cb: Listener<void>): void
  on(event: string, cb: unknown): void {
    if (event === 'blockChange') this.blockChangeListeners.push(cb as Listener<{ blockId: string }>)
    if (event === 'finish') this.finishListeners.push(cb as Listener<void>)
  }

  play() {
    this.playing = true
    this.speakCurrent()
  }

  pause() {
    this.playing = false
    this.driver.pause()
  }

  resume() {
    this.playing = true
    this.driver.resume()
  }

  skip() {
    this.driver.stop()
    this.advance()
  }

  jumpTo(blockId: string) {
    const i = this.blocks.findIndex(b => b.id === blockId)
    if (i >= 0) {
      this.index = i
      if (this.playing) this.speakCurrent()
    }
  }

  private advance() {
    this.index++
    if (this.index >= this.blocks.length) {
      this.playing = false
      this.finishListeners.forEach(cb => cb())
      return
    }
    if (this.playing) this.speakCurrent()
  }

  private speakCurrent() {
    const block = this.blocks[this.index]
    if (!block) return
    const text = this.textOf(block)
    if (!text) { this.advance(); return }
    this.blockChangeListeners.forEach(cb => cb({ blockId: block.id }))
    this.driver.speak(text, { rate: this.opts.rate, lang: this.opts.lang })
  }

  private textOf(block: ReadingBlock): string {
    switch (block.type) {
      case 'heading':   return block.text
      case 'paragraph': return block.children.map(this.inline).join('')
      case 'quote':     return block.blocks.map(b => this.textOf(b)).join(' ')
      case 'list':      return block.items.flat().map(b => this.textOf(b)).join('. ')
      case 'image':     return block.alt ? `图片：${block.alt}` : ''
      case 'code':      return ''
      case 'table':     return ''
      case 'divider':   return ''
    }
  }

  private inline = (n: { type: string; text?: string; children?: unknown[] }): string => {
    if (n.type === 'text' || n.type === 'code') return n.text ?? ''
    if (n.children) return (n.children as { type: string; text?: string; children?: unknown[] }[]).map(this.inline).join('')
    return ''
  }
}
