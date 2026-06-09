export interface SpeakOptions {
  rate?: number
  pitch?: number
  voice?: SpeechSynthesisVoice
  lang?: string
}

/**
 * Thin wrapper over window.speechSynthesis. We deliberately don't try to
 * fight cross-browser voice differences in v1 — the queue layer handles
 * sequencing, this only speaks one utterance.
 */
export class WebSpeechDriver {
  private current: SpeechSynthesisUtterance | null = null
  private endCb: (() => void) | null = null

  speak(text: string, opts: SpeakOptions = {}) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    this.stop()
    const u = new SpeechSynthesisUtterance(text)
    if (opts.rate)  u.rate = opts.rate
    if (opts.pitch) u.pitch = opts.pitch
    if (opts.voice) u.voice = opts.voice
    if (opts.lang)  u.lang = opts.lang
    u.onend = () => this.endCb?.()
    this.current = u
    window.speechSynthesis.speak(u)
  }

  pause()  { window.speechSynthesis?.pause() }
  resume() { window.speechSynthesis?.resume() }
  stop() {
    window.speechSynthesis?.cancel()
    this.current = null
  }

  onEnd(cb: () => void) { this.endCb = cb }
}
