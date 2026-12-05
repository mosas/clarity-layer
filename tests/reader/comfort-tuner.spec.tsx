import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { PRESET_PROFILES } from '@clarity/core'
import { afterEach, describe, expect, it } from 'vitest'
import { ComfortTuner } from '../../packages/reader-app/src/components/ComfortTuner'
import { useProfileStore } from '../../packages/reader-app/src/state/profile.store'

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
  })

  function render() {
    container = document.createElement('div')
    document.body.appendChild(container)
    act(() => {
      root = createRoot(container!)
      root.render(<ComfortTuner />)
    })
    return container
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
})
