import { describe, expect, it } from 'vitest'
import { profileToCssVariables, PRESET_PROFILES } from '@clarity/core'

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

  it('scopes variables to the requested selector', () => {
    const css = profileToCssVariables(PRESET_PROFILES['day-comfort']!, '.clarity-reader')
    expect(css.startsWith('.clarity-reader {')).toBe(true)
  })
})
