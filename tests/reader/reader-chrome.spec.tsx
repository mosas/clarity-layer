import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { act, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { PRESET_PROFILES, type ReadingDocument } from '@clarity/core'
import { afterEach, describe, expect, it } from 'vitest'
import { AudioControls } from '../../packages/reader-app/src/components/AudioControls'
import { EyeRestOverlay } from '../../packages/reader-app/src/components/EyeRestOverlay'
import { Outline } from '../../packages/reader-app/src/components/Outline'
import { useDocumentStore } from '../../packages/reader-app/src/state/document.store'
import { useProfileStore } from '../../packages/reader-app/src/state/profile.store'

const here = dirname(fileURLToPath(import.meta.url))
const chromeCss = readFileSync(join(here, '../../packages/reader-app/src/styles/reader-chrome.css'), 'utf8')
const profileCss = readFileSync(join(here, '../../packages/reader-app/src/styles/profile.css'), 'utf8')

const sample: ReadingDocument = {
  meta: { title: 'Chrome theme', language: 'zh', sourceUrl: 'about:chrome' },
  blocks: [
    { type: 'heading', level: 1, id: 'h1', text: 'Chrome theme' },
    { type: 'heading', level: 2, id: 'h2', text: '第二节' },
    { type: 'paragraph', id: 'p1', children: [{ type: 'text', text: '正文。' }] },
  ],
}

describe('reader chrome theme and large controls', () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  let root: Root | null = null
  let container: HTMLDivElement | null = null

  afterEach(() => {
    act(() => {
      root?.unmount()
    })
    container?.remove()
    root = null
    container = null
    useProfileStore.getState().setProfile(PRESET_PROFILES['day-comfort']!)
    useDocumentStore.setState({ doc: null, currentBlockId: null })
  })

  function render(node: ReactNode) {
    container = document.createElement('div')
    document.body.appendChild(container)
    act(() => {
      root = createRoot(container!)
      root.render(node)
    })
    return container
  }

  it('styles listen, outline, and rest chrome through --clarity-* tokens', () => {
    expect(chromeCss).toContain('var(--clarity-bg)')
    expect(chromeCss).toContain('var(--clarity-text)')
    expect(chromeCss).toContain('var(--clarity-link)')
    expect(chromeCss).toContain('var(--clarity-large-controls)')
    expect(chromeCss).not.toMatch(/#(?:[0-9a-fA-F]{3,8})\b/)
    expect(chromeCss).not.toContain('rgba(20, 20, 22')
    expect(chromeCss).not.toContain('rgba(0,0,0,0.05)')
    expect(chromeCss).not.toContain('#F2EAD9')
    expect(profileCss).toContain('--clarity-large-controls:')
  })

  it('grows clickable chrome to 44px when large controls are on', () => {
    expect(chromeCss).toContain('min-height: calc(32px + (var(--clarity-large-controls) * 12px))')
    expect(chromeCss).toContain('min-width: calc(32px + (var(--clarity-large-controls) * 12px))')
    // 0 → 32px, 1 → 44px
    expect(32 + 1 * 12).toBe(44)
    expect(PRESET_PROFILES['middle-age-large-print']!.accessibility.largeControls).toBe(true)
    expect(PRESET_PROFILES['day-comfort']!.accessibility.largeControls).toBe(false)
  })

  it('renders outline and rest overlay with themed classes', () => {
    useDocumentStore.getState().setDoc(sample)
    useProfileStore.getState().setProfile(PRESET_PROFILES['evening-soft-dark']!)

    const view = render(
      <>
        <Outline />
        <EyeRestOverlay onDismiss={() => {}} />
      </>,
    )

    const outline = view.querySelector('.clarity-outline')
    expect(outline).not.toBeNull()
    expect(outline?.getAttribute('aria-label')).toBe('大纲')
    expect(outline?.querySelector('a')?.getAttribute('href')).toBe('#h1')
    expect(outline?.getAttribute('style')).toBeNull()

    const rest = view.querySelector('.clarity-eye-rest')
    expect(rest).not.toBeNull()
    expect(rest?.getAttribute('style')).toBeNull()
    expect(view.querySelector('.clarity-eye-rest-panel')).not.toBeNull()
    const dismiss = view.querySelector('.clarity-eye-rest-dismiss')
    expect(dismiss?.textContent).toBe('继续阅读')
    expect(dismiss?.getAttribute('style')).toBeNull()
  })

  it('renders the listen bar with themed classes under a large-controls audio profile', () => {
    useDocumentStore.getState().setDoc(sample)
    useProfileStore.getState().setProfile(PRESET_PROFILES['middle-age-large-print']!)

    const view = render(<AudioControls />)
    const bar = view.querySelector('.clarity-audio-controls')
    expect(bar).not.toBeNull()
    expect(bar?.getAttribute('aria-label')).toBe('听读控制')
    expect(bar?.getAttribute('style')).toBeNull()
    const buttons = [...view.querySelectorAll('.clarity-audio-controls button')]
    expect(buttons.map(b => b.textContent)).toEqual(['朗读', '下一段'])
    expect(view.querySelector('.clarity-audio-rate input[type="range"]')).not.toBeNull()
  })
})
