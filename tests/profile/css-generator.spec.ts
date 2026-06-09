import { describe, expect, it } from 'vitest'
import { profileToCssVariables, PRESET_PROFILES } from '@clarity/core'

describe('profileToCssVariables', () => {
  it('emits --clarity-* variables', () => {
    const css = profileToCssVariables(PRESET_PROFILES['day-comfort']!)
    expect(css).toContain('--clarity-font-size: 21px')
    expect(css).toContain('--clarity-bg: #F7F3EA')
  })

  it('differs across presets', () => {
    const a = profileToCssVariables(PRESET_PROFILES['day-comfort']!)
    const b = profileToCssVariables(PRESET_PROFILES['evening-soft-dark']!)
    expect(a).not.toEqual(b)
  })
})
