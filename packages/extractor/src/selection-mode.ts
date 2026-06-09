/**
 * P1: Let the user pick the article container by hovering / clicking.
 * Skeleton only — wired in Phase 3.
 */
export class SelectionMode {
  private active = false
  private onConfirmCb?: (el: Element) => void

  start(onConfirm: (el: Element) => void) {
    this.active = true
    this.onConfirmCb = onConfirm
  }

  stop() {
    this.active = false
    this.onConfirmCb = undefined
  }

  isActive() { return this.active }
}
