import { describe, expect, it } from 'vitest'
import {
  validatePatch, PRESET_PROFILES, type ProfilePatch,
} from '@clarity/core'

describe('validatePatch', () => {
  const base = PRESET_PROFILES['day-comfort']!

  it('clamps oversized fontSize', () => {
    const patch: ProfilePatch = {
      intent: 'increase_font_size',
      patch: { typography: { fontSize: 200 } },
      explanation: '',
    }
    const result = validatePatch(patch, base)
    expect(result.adjustedPatch.patch.typography?.fontSize).toBeLessThanOrEqual(36)
  })

  it('rejects low contrast color pair', () => {
    const patch: ProfilePatch = {
      intent: 'noop',
      patch: { colors: { background: '#FFFFFF', text: '#EEEEEE' } },
      explanation: '',
    }
    const result = validatePatch(patch, base)
    expect(result.ok).toBe(false)
  })
})
