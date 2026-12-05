/// <reference types="chrome" />
import { handleMessage } from './router'
import { openReaderForActiveTab, openReaderForTab, openReaderWithError } from './open-reader'

const CONTEXT_MENU_ID = 'open-reader'

/**
 * Popup owns the toolbar click (default_popup is set), so action.onClicked
 * never fires. Extraction is triggered by:
 *   - popup 「打开阅读器」 → OPEN_READER_FOR_TAB
 *   - context menu
 *   - Alt+R command
 */

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: CONTEXT_MENU_ID,
      title: '在 Clarity 阅读器中打开',
      contexts: ['page', 'selection'],
    })
  })
})

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== CONTEXT_MENU_ID) return
  const result = tab?.id != null
    ? await openReaderForTab(tab.id)
    : await openReaderForActiveTab()
  if (!result.ok) {
    // No popup visible — surface the Chinese error in the reader tab.
    await openReaderWithError(result.error)
  }
})

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== 'open-reader') return
  const result = await openReaderForActiveTab()
  if (!result.ok) {
    await openReaderWithError(result.error)
  }
})

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  handleMessage(msg, sender).then(sendResponse)
  return true
})
