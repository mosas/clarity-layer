/// <reference types="chrome" />
import { runExtract } from './extract'
import { emptyExtractError, isEmptyDocument } from '../page-guards'

/**
 * Content script: extract on demand. Uses sendResponse so the background can
 * open the reader after a confirmed result (no fire-and-forget race).
 * Never mutates the host page DOM beyond Readability's clone (see ADR 0002).
 */
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type !== 'RUN_EXTRACT') return

  try {
    const doc = runExtract()
    if (isEmptyDocument(doc)) {
      sendResponse({ ok: false, error: emptyExtractError() })
      return true
    }
    sendResponse({ ok: true, doc })
  } catch {
    sendResponse({
      ok: false,
      error: {
        code: 'UNKNOWN',
        message: '提取正文时出错，请刷新页面后重试。',
      },
    })
  }
  return true
})
