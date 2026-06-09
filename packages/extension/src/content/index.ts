/// <reference types="chrome" />
import { runExtract } from './extract'

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === 'RUN_EXTRACT') {
    const doc = runExtract()
    chrome.runtime.sendMessage({ type: 'EXTRACT_RESULT', doc })
    sendResponse({ ok: true })
  }
})
