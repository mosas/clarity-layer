/// <reference types="chrome" />
import { isClarityMessage, type ClarityMessage } from './messaging'

const READER_URL = chrome.runtime.getURL('reader/index.html')

export async function handleMessage(raw: unknown, _sender: chrome.runtime.MessageSender) {
  if (!isClarityMessage(raw)) return { ok: false }
  const msg = raw as ClarityMessage
  switch (msg.type) {
    case 'EXTRACT_RESULT': {
      // Stash the extracted doc in session storage and open the reader tab.
      const key = `doc:${Date.now()}`
      await chrome.storage.session?.set({ [key]: msg.doc })
      await chrome.tabs.create({ url: `${READER_URL}?docKey=${encodeURIComponent(key)}` })
      return { ok: true }
    }
    default:
      return { ok: true }
  }
}
