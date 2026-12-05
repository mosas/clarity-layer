/// <reference types="chrome" />
import type { ReadingDocument } from '@clarity/core'
import type { ClarityResponse } from './messaging'
import {
  emptyExtractError,
  isEmptyDocument,
  isRestrictedUrl,
  restrictedError,
  type ExtractError,
} from '../page-guards'

const READER_URL = () => chrome.runtime.getURL('reader/index.html')

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

async function sendExtractWithRetry(
  tabId: number,
  attempts = 8,
): Promise<{ ok: true; doc: ReadingDocument } | { ok: false; error: ExtractError }> {
  let lastErr: unknown
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await chrome.tabs.sendMessage(tabId, { type: 'RUN_EXTRACT' }) as
        | { ok: true; doc: ReadingDocument }
        | { ok: false; error: ExtractError }
        | undefined
      if (res && typeof res === 'object' && 'ok' in res) return res
      lastErr = new Error('empty response')
    } catch (err) {
      lastErr = err
      await delay(40 + i * 20)
    }
  }
  return {
    ok: false,
    error: {
      code: 'TIMEOUT',
      message:
        '无法与页面通信。请刷新页面后再点「打开阅读器」，或确认此站点允许扩展运行。',
    },
  }
}

export async function stashAndOpenReader(doc: ReadingDocument): Promise<{ docKey: string }> {
  const key = `doc:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`
  await chrome.storage.session.set({ [key]: doc })
  await chrome.tabs.create({
    url: `${READER_URL()}?docKey=${encodeURIComponent(key)}`,
  })
  return { docKey: key }
}

export async function openReaderWithError(error: ExtractError): Promise<void> {
  const params = new URLSearchParams({
    error: error.message,
    code: error.code,
  })
  await chrome.tabs.create({ url: `${READER_URL()}?${params.toString()}` })
}

/**
 * Inject content script → extract → stash in session storage → open reader tab.
 * Used by popup, context menu, and Alt+R. Does not rely on action.onClicked.
 */
export async function openReaderForTab(tabId: number): Promise<ClarityResponse> {
  let tab: chrome.tabs.Tab
  try {
    tab = await chrome.tabs.get(tabId)
  } catch {
    return {
      ok: false,
      error: { code: 'NO_TAB', message: '找不到当前标签页，请换一个标签后再试。' },
    }
  }

  if (isRestrictedUrl(tab.url)) {
    return { ok: false, error: restrictedError(tab.url) }
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ['content.js'],
    })
  } catch {
    return {
      ok: false,
      error: {
        code: 'INJECT_FAILED',
        message:
          '无法在此页面注入脚本（可能权限不足）。请刷新页面后重试；若仍失败，可在扩展详情里允许访问该网站。',
      },
    }
  }

  const extracted = await sendExtractWithRetry(tabId)
  if (!extracted.ok) return extracted

  if (isEmptyDocument(extracted.doc)) {
    return { ok: false, error: emptyExtractError() }
  }

  const { docKey } = await stashAndOpenReader(extracted.doc)
  return { ok: true, docKey }
}

export async function openReaderForActiveTab(): Promise<ClarityResponse> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  if (!tab?.id) {
    return {
      ok: false,
      error: { code: 'NO_TAB', message: '找不到当前标签页，请换一个标签后再试。' },
    }
  }
  return openReaderForTab(tab.id)
}
