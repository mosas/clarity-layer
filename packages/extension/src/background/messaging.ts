import type { ReadingDocument } from '@clarity/core'

export type ClarityMessage =
  | { type: 'RUN_EXTRACT' }
  | { type: 'EXTRACT_RESULT'; doc: ReadingDocument }
  | { type: 'OPEN_READER'; doc: ReadingDocument }

export function isClarityMessage(m: unknown): m is ClarityMessage {
  return !!m && typeof m === 'object' && 'type' in (m as object)
}
