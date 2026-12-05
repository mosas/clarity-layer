import type { ReadingDocument } from '@clarity/core'
import type { ExtractError } from '../page-guards'

export type ClarityMessage =
  | { type: 'RUN_EXTRACT' }
  | { type: 'EXTRACT_RESULT'; doc: ReadingDocument }
  | { type: 'EXTRACT_FAILED'; error: ExtractError }
  | { type: 'OPEN_READER'; doc: ReadingDocument }
  | { type: 'OPEN_READER_FOR_TAB'; tabId?: number }

export type ClarityResponse =
  | { ok: true; docKey?: string }
  | { ok: false; error: ExtractError }

export function isClarityMessage(m: unknown): m is ClarityMessage {
  return !!m && typeof m === 'object' && 'type' in (m as object)
}
