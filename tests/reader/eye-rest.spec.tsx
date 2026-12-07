import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { PRESET_PROFILES } from '@clarity/core'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useEyeRest } from '../../packages/reader-app/src/hooks/useEyeRest'
import { useProfileStore } from '../../packages/reader-app/src/state/profile.store'

function Probe({ onState }: { onState: (state: { resting: boolean }) => void }) {
  const { resting } = useEyeRest()
  onState({ resting })
  return <div data-resting={resting ? 'yes' : 'no'} />
}

describe('useEyeRest eyeRestMode gate', () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  let root: Root | null = null
  let container: HTMLDivElement | null = null
  let latest: { resting: boolean } = { resting: false }

  beforeEach(() => {
    vi.useFakeTimers()
    latest = { resting: false }
  })

  afterEach(() => {
    act(() => {
      root?.unmount()
    })
    container?.remove()
    root = null
    container = null
    vi.useRealTimers()
    useProfileStore.getState().setProfile(PRESET_PROFILES['day-comfort']!)
  })

  function render() {
    container = document.createElement('div')
    document.body.appendChild(container)
    act(() => {
      root = createRoot(container!)
      root.render(<Probe onState={state => { latest = state }} />)
    })
    return container
  }

  it('does not show the rest overlay when eyeRestMode is off', () => {
    const day = PRESET_PROFILES['day-comfort']!
    expect(day.audio.eyeRestMode).toBe(false)
    expect(day.behavior.breakReminderMinutes).toBeGreaterThan(0)

    useProfileStore.getState().setProfile(day)
    const view = render()

    act(() => {
      vi.advanceTimersByTime(day.behavior.breakReminderMinutes * 60 * 1000 + 1000)
    })

    expect(latest.resting).toBe(false)
    expect(view.querySelector('[data-resting]')?.getAttribute('data-resting')).toBe('no')
  })

  it('shows the rest overlay when eyeRestMode is on after the reminder interval', () => {
    const audio = PRESET_PROFILES['low-fatigue-audio-assisted']!
    expect(audio.audio.eyeRestMode).toBe(true)

    useProfileStore.getState().setProfile(audio)
    const view = render()

    act(() => {
      vi.advanceTimersByTime(audio.behavior.breakReminderMinutes * 60 * 1000)
    })

    expect(latest.resting).toBe(true)
    expect(view.querySelector('[data-resting]')?.getAttribute('data-resting')).toBe('yes')
  })

  it('stops the reminder when eyeRestMode is turned off', () => {
    const audio = PRESET_PROFILES['low-fatigue-audio-assisted']!
    useProfileStore.getState().setProfile(audio)
    render()

    act(() => {
      vi.advanceTimersByTime(audio.behavior.breakReminderMinutes * 60 * 1000)
    })
    expect(latest.resting).toBe(true)

    act(() => {
      useProfileStore.getState().setProfile({
        ...audio,
        audio: { ...audio.audio, eyeRestMode: false },
      })
    })

    expect(latest.resting).toBe(false)

    act(() => {
      vi.advanceTimersByTime(audio.behavior.breakReminderMinutes * 60 * 1000)
    })
    expect(latest.resting).toBe(false)
  })

  it('does not rest in the turn eyeRestMode turns on', () => {
    const large = PRESET_PROFILES['middle-age-large-print']!
    expect(large.audio.eyeRestMode).toBe(false)
    useProfileStore.getState().setProfile(large)
    const view = render()
    expect(latest.resting).toBe(false)

    act(() => {
      useProfileStore.getState().setProfile({
        ...large,
        audio: { ...large.audio, eyeRestMode: true },
      })
    })

    expect(latest.resting).toBe(false)
    expect(view.querySelector('[data-resting]')?.getAttribute('data-resting')).toBe('no')
  })
})
