import { handleMessage } from './router'

/// <reference types="chrome" />

/**
 * On toolbar click: inject the content script into the active tab, ask it to
 * extract, then open the reader app in a new tab with the result.
 *
 * We do NOT use a persistent content_scripts entry — the user grants
 * activeTab by clicking, which keeps the permission story honest.
 */
chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['content.js'],
  })
  chrome.tabs.sendMessage(tab.id, { type: 'RUN_EXTRACT' })
})

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  handleMessage(msg, sender).then(sendResponse)
  return true
})
