import { describe, expect, it } from 'vitest'
import { contrastRatio, profileToCssVariables, PRESET_PROFILES } from '@clarity/core'

/**
 * Stable --clarity-* names. Reader styles and later patch cards depend on
 * these strings. Do not rename them.
 */
const STABLE_CSS_VARIABLES = [
  '--clarity-font-size',
  '--clarity-font-weight',
  '--clarity-line-height',
  '--clarity-paragraph-spacing',
  '--clarity-text',
  '--clarity-bg',
  '--clarity-max-zh-chars',
  '--clarity-max-en-chars',
  '--clarity-link',
  '--clarity-font-zh',
  '--clarity-font-en',
  '--clarity-letter-spacing',
  '--clarity-text-align',
  '--clarity-quote-bg',
  '--clarity-highlight',
  '--clarity-paragraph-highlight',
  '--clarity-large-controls',
  '--clarity-reduce-motion',
  '--clarity-tts-enabled',
  '--clarity-tts-rate',
] as const

function declarations(css: string): Map<string, string> {
  const values = new Map<string, string>()
  for (const match of css.matchAll(/(--clarity-[\w-]+):\s*([^;]+);/g)) {
    values.set(match[1]!, match[2]!.trim())
  }
  return values
}

describe('profileToCssVariables', () => {
  it('documents the stable day-comfort variable contract', () => {
    const css = declarations(profileToCssVariables(PRESET_PROFILES['day-comfort']!))

    expect([...css.keys()].sort()).toEqual([...STABLE_CSS_VARIABLES].sort())
    expect(css.get('--clarity-font-size')).toBe('21px')
    expect(css.get('--clarity-font-weight')).toBe('450')
    expect(css.get('--clarity-line-height')).toBe('1.7')
    expect(css.get('--clarity-paragraph-spacing')).toBe('1.15em')
    expect(css.get('--clarity-text')).toBe('#242424')
    expect(css.get('--clarity-bg')).toBe('#F7F3EA')
    expect(css.get('--clarity-max-zh-chars')).toBe('34')
    expect(css.get('--clarity-max-en-chars')).toBe('70')
    expect(css.get('--clarity-link')).toBe('#3A5F8A')
    expect(css.get('--clarity-letter-spacing')).toBe('0em')
  })

  it.each([
    'day-comfort',
    'evening-soft-dark',
    'middle-age-large-print',
    'low-fatigue-audio-assisted',
  ])('emits the stable variable names for %s', (id) => {
    const css = declarations(profileToCssVariables(PRESET_PROFILES[id]!))
    expect([...css.keys()].sort()).toEqual([...STABLE_CSS_VARIABLES].sort())
  })

  it('changes reading comfort between day and evening presets', () => {
    const day = declarations(profileToCssVariables(PRESET_PROFILES['day-comfort']!))
    const evening = declarations(profileToCssVariables(PRESET_PROFILES['evening-soft-dark']!))

    expect(evening.get('--clarity-font-size')).toBe('22px')
    expect(evening.get('--clarity-line-height')).toBe('1.8')
    expect(evening.get('--clarity-paragraph-spacing')).toBe('1.25em')
    expect(evening.get('--clarity-bg')).toBe('#121417')
    expect(evening.get('--clarity-text')).toBe('#E6E0D6')
    expect(evening.get('--clarity-link')).toBe('#9EC6F5')
    expect(evening.get('--clarity-max-zh-chars')).toBe('30')
    expect(evening.get('--clarity-max-en-chars')).toBe('64')
    expect(evening.get('--clarity-reduce-motion')).toBe('1')
    expect(day.get('--clarity-reduce-motion')).toBe('0')
  })


  it('makes middle-age large print clearly stronger than day comfort', () => {
    const day = declarations(profileToCssVariables(PRESET_PROFILES['day-comfort']!))
    const large = declarations(profileToCssVariables(PRESET_PROFILES['middle-age-large-print']!))

    expect(large.get('--clarity-font-size')).toBe('28px')
    expect(large.get('--clarity-font-weight')).toBe('600')
    expect(Number(large.get('--clarity-line-height'))).toBe(2)
    expect(large.get('--clarity-paragraph-spacing')).toBe('1.5em')
    expect(large.get('--clarity-max-zh-chars')).toBe('26')
    expect(large.get('--clarity-max-en-chars')).toBe('52')
    expect(large.get('--clarity-bg')).toBe('#F4E3C1')
    expect(large.get('--clarity-text')).toBe('#1F2328')
    expect(large.get('--clarity-quote-bg')).toBe('#E8D2A0')
    expect(large.get('--clarity-link')).toBe('#2A56A8')
    expect(large.get('--clarity-paragraph-highlight')).toBe('1')
    expect(large.get('--clarity-large-controls')).toBe('1')
    expect(contrastRatio('#2A56A8', '#E8D2A0')).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio('#2A56A8', '#F4E3C1')).toBeGreaterThanOrEqual(4.5)

    expect(Number.parseInt(large.get('--clarity-font-size')!, 10))
      .toBeGreaterThan(Number.parseInt(day.get('--clarity-font-size')!, 10))
    expect(Number(large.get('--clarity-font-weight')))
      .toBeGreaterThan(Number(day.get('--clarity-font-weight')))
    expect(Number(large.get('--clarity-line-height')))
      .toBeGreaterThan(Number(day.get('--clarity-line-height')))
    expect(Number(large.get('--clarity-max-zh-chars')))
      .toBeLessThan(Number(day.get('--clarity-max-zh-chars')))
    expect(Number(large.get('--clarity-max-en-chars')))
      .toBeLessThan(Number(day.get('--clarity-max-en-chars')))
    expect(large.get('--clarity-bg')).not.toBe(day.get('--clarity-bg'))
    expect(day.get('--clarity-large-controls')).toBe('0')

    const largeProfile = PRESET_PROFILES['middle-age-large-print']!
    expect(largeProfile.audio.enabled).toBe(true)
    expect(largeProfile.audio.eyeRestMode).toBe(false)
    expect(largeProfile.audio.rate).toBe(1)
    expect(largeProfile.behavior.breakReminderMinutes).toBe(15)
  })

  it('locks the low-fatigue audio-assisted preset', () => {
    const profile = PRESET_PROFILES['low-fatigue-audio-assisted']!
    const css = declarations(profileToCssVariables(profile))

    expect(css.get('--clarity-font-size')).toBe('23px')
    expect(css.get('--clarity-font-weight')).toBe('450')
    expect(css.get('--clarity-line-height')).toBe('1.9')
    expect(css.get('--clarity-paragraph-spacing')).toBe('1.3em')
    expect(css.get('--clarity-max-zh-chars')).toBe('26')
    expect(css.get('--clarity-max-en-chars')).toBe('56')
    expect(css.get('--clarity-bg')).toBe('#F5EFE3')
    expect(css.get('--clarity-text')).toBe('#222222')
    expect(css.get('--clarity-paragraph-highlight')).toBe('1')
    expect(css.get('--clarity-large-controls')).toBe('1')
    expect(css.get('--clarity-tts-enabled')).toBe('1')
    expect(css.get('--clarity-tts-rate')).toBe('0.95')
    expect(profile.audio.enabled).toBe(true)
    expect(profile.audio.eyeRestMode).toBe(true)
    expect(profile.audio.rate).toBe(0.95)
    expect(profile.behavior.breakReminderMinutes).toBe(11)
  })

  it('scopes variables to the requested selector', () => {
    const css = profileToCssVariables(PRESET_PROFILES['day-comfort']!, '.clarity-reader')
    expect(css.startsWith('.clarity-reader {')).toBe(true)
  })
})
