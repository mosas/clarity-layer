/**
 * Soft eye-rest reminder. The renderer dims briefly or shows a small overlay;
 * audio (if enabled) can keep playing so the user can close their eyes.
 */
export class EyeRestTimer {
  private timer: ReturnType<typeof setInterval> | null = null
  constructor(
    private readonly minutes: number,
    private readonly onRest: () => void,
  ) {}

  start() {
    this.stop()
    this.timer = setInterval(this.onRest, this.minutes * 60 * 1000)
  }

  stop() {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
  }

  pauseFor(seconds: number) {
    this.stop()
    setTimeout(() => this.start(), seconds * 1000)
  }
}
