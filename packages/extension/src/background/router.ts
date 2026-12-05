/// <reference types="chrome" />
import { isClarityMessage, type ClarityMessage, type ClarityResponse } from './messaging'
import { openReaderForActiveTab, openReaderForTab, stashAndOpenReader } from './open-reader'
import { emptyExtractError, isEmptyDocument } from '../page-guards'

export async function handleMessage(
  raw: unknown,
  _sender: chrome.runtime.MessageSender,
): Promise<ClarityResponse | { ok: boolean }> {
  if (!isClarityMessage(raw)) return { ok: false }
  const msg = raw as ClarityMessage

  switch (msg.type) {
    case 'OPEN_READER_FOR_TAB': {
      if (typeof msg.tabId === 'number') return openReaderForTab(msg.tabId)
      return openReaderForActiveTab()
    }

    case 'OPEN_READER': {
      if (isEmptyDocument(msg.doc)) {
        return { ok: false, error: emptyExtractError() }
      }
      const { docKey } = await stashAndOpenReader(msg.doc)
      return { ok: true, docKey }
    }

    case 'EXTRACT_RESULT': {
      // Legacy path: content script pushed the doc directly.
      if (isEmptyDocument(msg.doc)) {
        return { ok: false, error: emptyExtractError() }
      }
      const { docKey } = await stashAndOpenReader(msg.doc)
      return { ok: true, docKey }
    }

    case 'EXTRACT_FAILED':
      return { ok: false, error: msg.error }

    case 'RUN_EXTRACT':
      // Handled only in the content script.
      return { ok: true }

    default:
      return { ok: true }
  }
}
