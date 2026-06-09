/**
 * P1: After extraction the user can click blocks to remove them.
 */
export class DeletionMode {
  private active = false
  private onDeleteCb?: (blockId: string) => void

  start(onDelete: (blockId: string) => void) {
    this.active = true
    this.onDeleteCb = onDelete
  }

  stop() {
    this.active = false
    this.onDeleteCb = undefined
  }
}
