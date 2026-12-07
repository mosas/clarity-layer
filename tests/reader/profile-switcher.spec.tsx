import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { PRESET_PROFILES, type ReadingDocument } from '@clarity/core'
import { MY_READING_PROFILE_NAME } from '@clarity/storage'
import { afterEach, describe, expect, it } from 'vitest'
import { ProfileSwitcher } from '../../packages/reader-app/src/components/ProfileSwitcher'
import { ReaderView } from '../../packages/reader-app/src/components/ReaderView'
import { useDocumentStore } from '../../packages/reader-app/src/state/document.store'
import { useProfileStore, waitForProfileWrites } from '../../packages/reader-app/src/state/profile.store'

const sample: ReadingDocument = {
  meta: { title: 'Profile switch', language: 'en', sourceUrl: 'about:test' },
  blocks: [
    { type: 'paragraph', id: 'p1', children: [{ type: 'text', text: 'The column follows the profile.' }] },
  ],
}

function profileCss(): string {
  return document.head.querySelector('style[data-clarity="profile"]')?.textContent ?? ''
}

describe('ProfileSwitcher', () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  let root: Root | null = null
  let container: HTMLDivElement | null = null

  afterEach(async () => {
    act(() => {
      root?.unmount()
    })
    container?.remove()
    root = null
    container = null
    await waitForProfileWrites()
    await act(async () => {
      useProfileStore.getState().setProfile(PRESET_PROFILES['evening-soft-dark']!)
      await waitForProfileWrites()
      useProfileStore.getState().resetComfort()
      useProfileStore.getState().setProfile(PRESET_PROFILES['day-comfort']!)
      await waitForProfileWrites()
    })
    window.localStorage.removeItem('clarity:profiles')
    window.localStorage.removeItem('clarity:profile.active')
    window.localStorage.removeItem('clarity:reading-position')
    useProfileStore.setState({ savedCustomProfile: null })
    useDocumentStore.setState({ doc: null, currentBlockId: null })
  })

  function render() {
    container = document.createElement('div')
    document.body.appendChild(container)
    act(() => {
      root = createRoot(container!)
      root.render(
        <>
          <ProfileSwitcher />
          <ReaderView />
        </>,
      )
    })
    return container
  }

  function buttonNamed(view: HTMLElement, name: string): HTMLButtonElement {
    const button = [...view.querySelectorAll('button')].find(el => el.textContent?.includes(name))
    if (!button) throw new Error(`missing profile button: ${name}`)
    return button as HTMLButtonElement
  }

  it('applies the active built-in profile to :root and marks it with text', () => {
    useDocumentStore.getState().setDoc(sample)
    const view = render()

    const buttons = [...view.querySelectorAll('.clarity-profile-switcher button')]
    expect(buttons.map(button => button.textContent)).toEqual([
      expect.stringContaining('Day Comfort'),
      expect.stringContaining('Evening Soft Dark'),
      expect.stringContaining('Middle-Age Large Print'),
      expect.stringContaining('Low Fatigue Audio-Assisted'),
    ])
    for (const button of buttons) {
      expect(button.tabIndex).not.toBe(-1)
    }

    expect(buttonNamed(view, 'Day Comfort').textContent).toContain('当前使用中')
    expect(buttonNamed(view, 'Evening Soft Dark').textContent).not.toContain('当前使用中')
    expect(profileCss().startsWith(':root {')).toBe(true)
    expect(profileCss()).toContain('--clarity-bg: #F7F3EA')
    expect(profileCss()).toContain('--clarity-text: #242424')

    act(() => {
      buttonNamed(view, 'Evening Soft Dark').click()
    })

    expect(useProfileStore.getState().profile.id).toBe('evening-soft-dark')
    expect(buttonNamed(view, 'Evening Soft Dark').textContent).toContain('当前使用中')
    expect(buttonNamed(view, 'Day Comfort').textContent).not.toContain('当前使用中')
    expect(profileCss()).toContain('--clarity-bg: #121417')
    expect(profileCss()).toContain('--clarity-text: #E6E0D6')
    expect(view.querySelector('[data-block-id="p1"]')?.getAttribute('style')).toBeNull()

    act(() => {
      buttonNamed(view, 'Day Comfort').click()
    })

    expect(useProfileStore.getState().profile.id).toBe('day-comfort')
    expect(profileCss()).toContain('--clarity-bg: #F7F3EA')
    expect(profileCss()).toContain('--clarity-text: #242424')
  })

  it('lists 我的阅读方式 after save and restores it when switching back', async () => {
    // A saved position schedules scrollIntoView on a timer; this test awaits,
    // so jsdom must have a stub (see tests/setup-local-storage.ts).
    window.localStorage.setItem('clarity:reading-position', JSON.stringify([
      { url: sample.meta.sourceUrl, blockId: 'p1', updatedAt: 1 },
    ]))
    useDocumentStore.getState().setDoc(sample)
    const day = PRESET_PROFILES['day-comfort']!
    await act(async () => {
      useProfileStore.getState().setProfile({
        ...day,
        typography: { ...day.typography, fontSize: 28 },
      })
      await waitForProfileWrites()
    })

    const view = render()
    expect(view.textContent).not.toContain(MY_READING_PROFILE_NAME)

    await act(async () => {
      await useProfileStore.getState().saveReadingProfile()
      await waitForProfileWrites()
    })

    const labels = [...view.querySelectorAll('.clarity-profile-switcher button')].map(b => b.textContent)
    expect(labels).toEqual([
      expect.stringContaining('Day Comfort'),
      expect.stringContaining('Evening Soft Dark'),
      expect.stringContaining('Middle-Age Large Print'),
      expect.stringContaining('Low Fatigue Audio-Assisted'),
      expect.stringContaining(MY_READING_PROFILE_NAME),
    ])
    expect(buttonNamed(view, MY_READING_PROFILE_NAME).textContent).toContain('当前使用中')
    expect(buttonNamed(view, MY_READING_PROFILE_NAME).getAttribute('aria-pressed')).toBe('true')
    expect(buttonNamed(view, 'Day Comfort').textContent).not.toContain('当前使用中')
    expect(useProfileStore.getState().profile.id).toBe('my-reading-profile')
    expect(profileCss()).toContain('--clarity-font-size: 28px')

    act(() => {
      buttonNamed(view, 'Evening Soft Dark').click()
    })
    expect(useProfileStore.getState().profile.id).toBe('evening-soft-dark')
    expect(buttonNamed(view, 'Evening Soft Dark').textContent).toContain('当前使用中')
    expect(buttonNamed(view, MY_READING_PROFILE_NAME).textContent).not.toContain('当前使用中')
    expect(buttonNamed(view, MY_READING_PROFILE_NAME).getAttribute('aria-pressed')).toBe('false')
    expect(profileCss()).toContain('--clarity-bg: #121417')

    act(() => {
      buttonNamed(view, MY_READING_PROFILE_NAME).click()
    })
    expect(useProfileStore.getState().profile.id).toBe('my-reading-profile')
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(28)
    expect(buttonNamed(view, MY_READING_PROFILE_NAME).textContent).toContain('当前使用中')
    expect(profileCss()).toContain('--clarity-font-size: 28px')
  })

  it('keeps tuned clarity, listening, and eye rest when switching back to 我的阅读方式', async () => {
    useDocumentStore.getState().setDoc(sample)
    const day = PRESET_PROFILES['day-comfort']!
    await act(async () => {
      useProfileStore.getState().setProfile(day)
      await waitForProfileWrites()
      useProfileStore.getState().previewComfort('text_clarity', 600)
      useProfileStore.getState().previewComfort('audio_assist', 1)
      useProfileStore.getState().previewComfort('eye_rest', 1)
      await useProfileStore.getState().saveReadingProfile()
      await waitForProfileWrites()
    })

    const view = render()
    await act(async () => {
      await waitForProfileWrites()
    })
    act(() => {
      buttonNamed(view, 'Evening Soft Dark').click()
    })
    expect(useProfileStore.getState().profile.id).toBe('evening-soft-dark')

    act(() => {
      buttonNamed(view, MY_READING_PROFILE_NAME).click()
    })
    const restored = useProfileStore.getState().profile
    expect(restored.typography.fontWeight).toBe(600)
    expect(restored.colors.text).toBe('#1F2328')
    expect(restored.audio.enabled).toBe(true)
    expect(restored.audio.autoHighlight).toBe(true)
    expect(restored.audio.eyeRestMode).toBe(true)
    expect(restored.behavior.breakReminderMinutes).toBe(15)
  })

  it('keeps a visible focus style on profile options', () => {
    const css = readFileSync(
      join(dirname(fileURLToPath(import.meta.url)), '../../packages/reader-app/src/styles/profile.css'),
      'utf8',
    )
    expect(css).toContain('.clarity-profile-option:focus-visible')
    expect(css).toContain('outline: 2px solid var(--clarity-text)')
  })
})
