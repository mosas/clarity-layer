import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { PRESET_PROFILES, type ReadingDocument } from '@clarity/core'
import { ReadingPositionStore } from '@clarity/storage'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  const mem = new Map<string, string>()
  const localStorage = {
    getItem(key: string) { return mem.get(key) ?? null },
    setItem(key: string, value: string) { mem.set(key, String(value)) },
    removeItem(key: string) { mem.delete(key) },
    clear() { mem.clear() },
    key(index: number) { return [...mem.keys()][index] ?? null },
    get length() { return mem.size },
  }
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    writable: true,
    value: localStorage,
  })
})
import { ComfortTuner } from '../../packages/reader-app/src/components/ComfortTuner'
import { useReadingPosition } from '../../packages/reader-app/src/hooks/useReadingPosition'
import { useDocumentStore } from '../../packages/reader-app/src/state/document.store'
import { useProfileStore, waitForProfileWrites } from '../../packages/reader-app/src/state/profile.store'
import { readStoredReadingPosition } from '../../packages/reader-app/src/state/reading-position.store'

function PositionSaver() {
  useReadingPosition()
  return null
}

const sample: ReadingDocument = {
  meta: { title: 'Sample', language: 'zh', sourceUrl: 'sample://article' },
  blocks: [
    { type: 'paragraph', id: 'p1', children: [{ type: 'text', text: '第一段。' }] },
    { type: 'paragraph', id: 'p2', children: [{ type: 'text', text: '第二段。' }] },
  ],
}

function buttonNamed(view: HTMLElement, name: string): HTMLButtonElement {
  const button = [...view.querySelectorAll('button')].find(el =>
    el.textContent === name || el.getAttribute('aria-label') === name,
  )
  if (!button) throw new Error(`missing control: ${name}`)
  return button as HTMLButtonElement
}

describe('profile persistence', () => {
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
    useDocumentStore.setState({ doc: null, currentBlockId: null })
  })

  function render(node: ReactElement = <ComfortTuner />) {
    container = document.createElement('div')
    document.body.appendChild(container)
    act(() => {
      root = createRoot(container!)
      root.render(node)
    })
    return container
  }

  it('restores the saved profile when the app boots on day comfort', async () => {
    const base = PRESET_PROFILES['day-comfort']!
    useProfileStore.setState({
      profile: {
        ...base,
        typography: { ...base.typography, fontSize: 30 },
      },
    })

    await act(async () => {
      await useProfileStore.getState().saveReadingProfile()
    })
    expect(useProfileStore.getState().profile.id).toBe('my-reading-profile')
    expect(useProfileStore.getState().profile.name).toBe('我的阅读方式')

    await act(async () => {
      useProfileStore.getState().setProfile(base)
      await waitForProfileWrites()
    })

    expect(useProfileStore.getState().profile.id).toBe('my-reading-profile')
    expect(useProfileStore.getState().profile.builtIn).toBe(false)
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(30)
    const css = document.head.querySelector('style[data-clarity="profile"]')?.textContent ?? ''
    expect(css).toContain('--clarity-font-size: 30px')
  })

  it('saves from the tuner, restores on reload, and resets to the preset', async () => {
    const evening = PRESET_PROFILES['evening-soft-dark']!
    await act(async () => {
      useProfileStore.getState().setProfile(evening)
      await waitForProfileWrites()
    })

    const view = render()
    act(() => {
      buttonNamed(view, '舒适调节').click()
    })
    expect(view.textContent).toContain('保存为我的阅读方式')
    expect(view.textContent).toContain('恢复默认')
    expect(view.textContent).toContain('完成')
    expect(view.textContent).toContain('撤回刚才的调整')

    act(() => {
      buttonNamed(view, '字的大小 增大').click()
    })
    const tuned = useProfileStore.getState().profile.typography.fontSize
    expect(tuned).toBe(evening.typography.fontSize + 1)

    await act(async () => {
      buttonNamed(view, '保存为我的阅读方式').click()
      await waitForProfileWrites()
      await Promise.resolve()
    })

    expect(useProfileStore.getState().profile.id).toBe('my-reading-profile')
    expect(useProfileStore.getState().profile.name).toBe('我的阅读方式')
    expect(useProfileStore.getState().profile.builtIn).toBe(false)
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(tuned)
    const status = [...view.querySelectorAll('.clarity-tuner-current')].map(el => el.textContent)
    expect(status).toContain('已保存')
    expect(status).toContain('当前：我的阅读方式')

    await act(async () => {
      useProfileStore.setState({ profile: PRESET_PROFILES['day-comfort']! })
      const restored = await useProfileStore.getState().rehydrateReadingProfile()
      expect(restored?.id).toBe('my-reading-profile')
      expect(restored?.typography.fontSize).toBe(tuned)
    })

    act(() => {
      buttonNamed(view, '恢复默认').click()
    })
    expect(useProfileStore.getState().profile.id).toBe('evening-soft-dark')
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(evening.typography.fontSize)
    await act(async () => {
      await waitForProfileWrites()
      useProfileStore.setState({ profile: PRESET_PROFILES['day-comfort']! })
      const restored = await useProfileStore.getState().rehydrateReadingProfile()
      expect(restored?.id).toBe('evening-soft-dark')
      expect(restored?.typography.fontSize).toBe(evening.typography.fontSize)
    })
  })

  it('keeps an unsaved preview out of local storage', async () => {
    const day = PRESET_PROFILES['day-comfort']!
    await act(async () => {
      useProfileStore.getState().setProfile(day)
      await waitForProfileWrites()
    })
    const view = render()
    act(() => {
      buttonNamed(view, '舒适调节').click()
    })
    act(() => {
      buttonNamed(view, '字的大小 增大').click()
    })
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(day.typography.fontSize + 1)

    await act(async () => {
      useProfileStore.setState({ profile: day })
      const restored = await useProfileStore.getState().rehydrateReadingProfile()
      expect(restored).toBeNull()
    })
    expect(useProfileStore.getState().profile.id).toBe('day-comfort')
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(day.typography.fontSize)
  })

  it('saves and restores the reading block for the sample document', async () => {
    render(<PositionSaver />)
    const positions = new ReadingPositionStore()
    await positions.save({
      url: sample.meta.sourceUrl,
      blockId: 'p2',
      updatedAt: 1,
    })
    expect(readStoredReadingPosition(sample.meta.sourceUrl)?.blockId).toBe('p2')

    await act(async () => {
      useDocumentStore.getState().setDoc(sample)
    })

    expect(useDocumentStore.getState().currentBlockId).toBe('p2')
    expect(readStoredReadingPosition(sample.meta.sourceUrl)?.blockId).toBe('p2')
    const blockId = useDocumentStore.getState().currentBlockId
    useProfileStore.getState().previewComfort('text_size', 24)
    expect(useDocumentStore.getState().currentBlockId).toBe(blockId)
  })

  it('saves clarity, listening, and eye rest, then reset and undo return to the preset', async () => {
    const day = PRESET_PROFILES['day-comfort']!
    await act(async () => {
      useProfileStore.getState().setProfile(day)
      await waitForProfileWrites()
    })
    const view = render()
    act(() => {
      buttonNamed(view, '舒适调节').click()
    })

    const clarity = view.querySelector('input[aria-labelledby="clarity-tuner-text_clarity"]') as HTMLInputElement
    act(() => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
      setter?.call(clarity, '600')
      clarity.dispatchEvent(new Event('input', { bubbles: true }))
      clarity.dispatchEvent(new Event('change', { bubbles: true }))
    })
    act(() => {
      buttonNamed(view, '需要时可以朗读当前段落，已关闭').click()
    })
    act(() => {
      buttonNamed(view, '眼睛累时提醒我休息一下，已关闭').click()
    })

    expect(useProfileStore.getState().profile.typography.fontWeight).toBe(600)
    expect(useProfileStore.getState().profile.colors.text).toBe('#1F2328')
    expect(useProfileStore.getState().profile.audio.enabled).toBe(true)
    expect(useProfileStore.getState().profile.audio.autoHighlight).toBe(true)
    expect(useProfileStore.getState().profile.audio.eyeRestMode).toBe(true)
    expect(useProfileStore.getState().profile.behavior.breakReminderMinutes).toBe(15)

    await act(async () => {
      buttonNamed(view, '保存为我的阅读方式').click()
      await waitForProfileWrites()
    })

    await act(async () => {
      useProfileStore.setState({ profile: day })
      const restored = await useProfileStore.getState().rehydrateReadingProfile()
      expect(restored?.typography.fontWeight).toBe(600)
      expect(restored?.colors.text).toBe('#1F2328')
      expect(restored?.audio.enabled).toBe(true)
      expect(restored?.audio.autoHighlight).toBe(true)
      expect(restored?.audio.eyeRestMode).toBe(true)
      expect(restored?.behavior.breakReminderMinutes).toBe(15)
    })

    act(() => {
      buttonNamed(view, '恢复默认').click()
    })
    expect(useProfileStore.getState().profile.id).toBe('day-comfort')
    expect(useProfileStore.getState().profile.typography.fontWeight).toBe(450)
    expect(useProfileStore.getState().profile.colors.text).toBe('#242424')
    expect(useProfileStore.getState().profile.audio.enabled).toBe(false)
    expect(useProfileStore.getState().profile.audio.eyeRestMode).toBe(false)

    act(() => {
      buttonNamed(view, '文字清晰度 增大').click()
    })
    act(() => {
      buttonNamed(view, '撤回刚才的调整').click()
    })
    expect(useProfileStore.getState().profile.typography.fontWeight).toBe(450)
    expect(useProfileStore.getState().profile.colors.text).toBe('#242424')
  })
})
