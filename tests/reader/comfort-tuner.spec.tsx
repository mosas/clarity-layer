import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { PRESET_PROFILES, type ReadingDocument } from '@clarity/core'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AudioControls } from '../../packages/reader-app/src/components/AudioControls'
import { ComfortTuner } from '../../packages/reader-app/src/components/ComfortTuner'
import { useAudioStore } from '../../packages/reader-app/src/state/audio.store'
import { useDocumentStore } from '../../packages/reader-app/src/state/document.store'
import { useProfileStore } from '../../packages/reader-app/src/state/profile.store'

const tunerCss = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), '../../packages/reader-app/src/styles/comfort-tuner.css'),
  'utf8',
)

const spoken: ReadingDocument = {
  meta: { title: '听读', language: 'zh', sourceUrl: 'about:listen' },
  blocks: [
    { type: 'paragraph', id: 'p1', children: [{ type: 'text', text: '一段正文。' }] },
  ],
}

function setRange(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
  setter?.call(input, value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
  input.dispatchEvent(new Event('change', { bubbles: true }))
}

function profileCss(): string {
  return document.head.querySelector('style[data-clarity="profile"]')?.textContent ?? ''
}

function buttonNamed(view: HTMLElement, name: string): HTMLButtonElement {
  const button = [...view.querySelectorAll('button')].find(el =>
    el.textContent === name || el.getAttribute('aria-label') === name,
  )
  if (!button) throw new Error(`missing control: ${name}`)
  return button as HTMLButtonElement
}

describe('ComfortTuner', () => {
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
    useAudioStore.setState({ playing: false, rate: 1 })
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  function render(withAudio = false) {
    container = document.createElement('div')
    document.body.appendChild(container)
    act(() => {
      root = createRoot(container!)
      root.render(withAudio ? <><ComfortTuner /><AudioControls /></> : <ComfortTuner />)
    })
    return container
  }

  function installSpeech() {
    const speak = vi.fn()
    const pause = vi.fn()
    vi.stubGlobal('SpeechSynthesisUtterance', class {
      rate = 1
      pitch = 1
      lang = ''
      voice: SpeechSynthesisVoice | null = null
      onend: (() => void) | null = null
      constructor(public text: string) {}
    })
    vi.stubGlobal('speechSynthesis', { speak, pause, resume: vi.fn(), cancel: vi.fn() })
    return { speak, pause }
  }

  function press(key: string, target: HTMLElement, shiftKey = false) {
    act(() => {
      target.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true }))
    })
  }

  it('previews comfort controls through CSS variables and can reset', () => {
    const view = render()
    const style = document.head.querySelector('style[data-clarity="profile"]')

    act(() => {
      buttonNamed(view, '舒适调节').click()
    })

    expect(view.querySelector('#clarity-tuner-title')?.textContent).toBe('舒适调节')
    expect(view.textContent).toContain('字的大小')
    expect(view.textContent).toContain('行与行的距离')
    expect(view.textContent).toContain('背景感觉')
    expect(view.textContent).toContain('每行长度')
    expect(view.textContent).toContain('当前适中')
    expect(view.querySelector('[aria-live="polite"]')).not.toBeNull()

    act(() => {
      buttonNamed(view, '字的大小 增大').click()
    })
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(22)
    expect(profileCss()).toContain('--clarity-font-size: 22px')
    expect(document.head.querySelector('style[data-clarity="profile"]')).toBe(style)

    act(() => {
      buttonNamed(view, '字的大小 减小').click()
    })
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(21)

    const spacing = view.querySelector('input[aria-labelledby="clarity-tuner-line_spacing"]') as HTMLInputElement
    act(() => {
      setRange(spacing, '200')
    })
    expect(profileCss()).toContain('--clarity-line-height: 2')

    const softness = view.querySelector('input[aria-labelledby="clarity-tuner-background_softness"]') as HTMLInputElement
    act(() => {
      setRange(softness, '3')
    })
    expect(profileCss()).toContain('--clarity-bg: #F4EBDD')

    const width = view.querySelector('input[aria-labelledby="clarity-tuner-line_width"]') as HTMLInputElement
    act(() => {
      setRange(width, '14')
    })
    expect(profileCss()).toContain('--clarity-max-zh-chars: 26')

    act(() => {
      buttonNamed(view, '恢复默认').click()
    })
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(21)
    expect(profileCss()).toContain('--clarity-bg: #F7F3EA')
    expect(profileCss()).toContain('--clarity-line-height: 1.7')
    expect(profileCss()).toContain('--clarity-max-zh-chars: 34')

    act(() => {
      buttonNamed(view, '字的大小 增大').click()
    })
    act(() => {
      buttonNamed(view, '撤回刚才的调整').click()
    })
    expect(useProfileStore.getState().profile.typography.fontSize).toBe(21)

    act(() => {
      buttonNamed(view, '完成').click()
    })
    expect(view.querySelector('.clarity-tuner')).toBeNull()
  })

  it('tunes text clarity on light and dark pages', () => {
    vi.useFakeTimers()
    const view = render()
    act(() => {
      buttonNamed(view, '舒适调节').click()
    })

    const labels = ['字的大小', '行与行的距离', '背景感觉', '每行长度', '文字清晰度', '需要时可以朗读当前段落', '眼睛累时提醒我休息一下']
    let cursor = -1
    for (const label of labels) {
      const at = view.textContent?.indexOf(label) ?? -1
      expect(at).toBeGreaterThan(cursor)
      cursor = at
    }

    const clarityLabel = view.querySelector('#clarity-tuner-text_clarity')
    expect(clarityLabel?.parentElement?.querySelector('.clarity-tuner-state')?.textContent).toBe('当前适中')

    act(() => {
      buttonNamed(view, '文字清晰度 增大').click()
    })
    expect(view.querySelector('[aria-live="polite"]')?.textContent).toBe('')
    act(() => {
      buttonNamed(view, '文字清晰度 增大').click()
    })
    act(() => {
      vi.advanceTimersByTime(400)
    })
    expect(view.querySelector('[aria-live="polite"]')?.textContent).toBe('已调整：文字更清楚。')
    expect(useProfileStore.getState().profile.typography.fontWeight).toBe(550)
    expect(profileCss()).toContain('--clarity-font-weight: 550')
    expect(profileCss()).toContain('--clarity-text: #212226')

    act(() => {
      useProfileStore.getState().resetComfort()
    })
    act(() => {
      buttonNamed(view, '文字清晰度 增大').click()
    })
    expect(profileCss()).toContain('--clarity-font-weight: 500')
    expect(profileCss()).toContain('--clarity-text: #222323')

    const clarity = view.querySelector('input[aria-labelledby="clarity-tuner-text_clarity"]') as HTMLInputElement
    press('End', clarity)
    expect(useProfileStore.getState().profile.typography.fontWeight).toBe(600)
    press('Home', clarity)
    expect(useProfileStore.getState().profile.typography.fontWeight).toBe(400)
    press('ArrowRight', clarity, true)
    expect(useProfileStore.getState().profile.typography.fontWeight).toBe(500)

    act(() => {
      useProfileStore.getState().setProfile(PRESET_PROFILES['evening-soft-dark']!)
    })
    act(() => {
      buttonNamed(view, '文字清晰度 增大').click()
    })
    expect(profileCss()).toContain('--clarity-text: #EBE4D8')
    expect(profileCss()).toContain('--clarity-bg: #121417')
  })

  it('turns listening on without speaking, and pauses when listening turns off', () => {
    const { speak, pause } = installSpeech()
    useDocumentStore.getState().setDoc(spoken)
    const view = render(true)
    act(() => {
      buttonNamed(view, '舒适调节').click()
    })

    expect(buttonNamed(view, '需要时可以朗读当前段落，已关闭').getAttribute('aria-pressed')).toBe('false')
    act(() => {
      buttonNamed(view, '需要时可以朗读当前段落，已关闭').click()
    })
    expect(buttonNamed(view, '需要时可以朗读当前段落，已开启').getAttribute('aria-pressed')).toBe('true')
    expect(useProfileStore.getState().profile.audio.enabled).toBe(true)
    expect(speak).not.toHaveBeenCalled()
    expect(view.textContent).toContain('朗读')

    act(() => {
      useProfileStore.getState().setProfile(PRESET_PROFILES['low-fatigue-audio-assisted']!)
    })
    act(() => {
      buttonNamed(view, '朗读').click()
    })
    expect(speak).toHaveBeenCalledTimes(1)

    act(() => {
      buttonNamed(view, '需要时可以朗读当前段落，已开启').click()
    })
    expect(pause).toHaveBeenCalledTimes(1)
    expect(speak).toHaveBeenCalledTimes(1)
    expect(view.querySelector('.clarity-audio-controls')).toBeNull()

    act(() => {
      buttonNamed(view, '需要时可以朗读当前段落，已关闭').click()
    })
    expect(speak).toHaveBeenCalledTimes(1)
    expect(view.querySelector('.clarity-audio-controls')?.textContent).toContain('朗读')
  })

  it('turns the rest reminder on without showing the overlay', () => {
    useProfileStore.getState().setProfile(PRESET_PROFILES['middle-age-large-print']!)
    const view = render()
    act(() => {
      buttonNamed(view, '舒适调节').click()
    })

    const rest = buttonNamed(view, '眼睛累时提醒我休息一下，已关闭')
    expect(rest.classList.contains('clarity-tuner-action')).toBe(true)
    expect(rest.classList.contains('clarity-tuner-switch')).toBe(true)
    const step = buttonNamed(view, '文字清晰度 增大')
    expect(step.classList.contains('clarity-tuner-step')).toBe(true)
    expect(tunerCss).toContain('min-height: 44px')
    expect(tunerCss).toContain('.clarity-tuner-switch')

    act(() => {
      rest.click()
    })
    expect(buttonNamed(view, '眼睛累时提醒我休息一下，已开启').getAttribute('aria-pressed')).toBe('true')
    expect(useProfileStore.getState().profile.audio.eyeRestMode).toBe(true)
    expect(view.textContent).not.toContain('休息一下眼睛')
  })
})
