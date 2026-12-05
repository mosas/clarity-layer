import { describe, expect, it } from 'vitest'
import {
  PRESET_PROFILES,
  buildPatchFromComfortControl,
  meetsContrast,
  readComfortControl,
  validatePatch,
} from '@clarity/core'
import { applyPatch } from '@clarity/ai-controller'

const day = PRESET_PROFILES['day-comfort']!
const evening = PRESET_PROFILES['evening-soft-dark']!

function applied(control: Parameters<typeof buildPatchFromComfortControl>[0], value: number, profile = day) {
  const patch = buildPatchFromComfortControl(control, value, profile)
  const validation = validatePatch(patch, profile)
  return applyPatch(profile, validation.adjustedPatch)
}

describe('buildPatchFromComfortControl', () => {
  it('maps text size onto fontSize inside the comfort range', () => {
    expect(readComfortControl('text_size', day)).toBe(21)
    const larger = applied('text_size', 30)
    expect(larger.typography.fontSize).toBe(30)
    expect(applied('text_size', 18).typography.fontSize).toBe(18)
    expect(buildPatchFromComfortControl('text_size', 30, day).intent).toBe('text_size')
    expect(buildPatchFromComfortControl('text_size', 30, day).explanation).toBe('已调整：字更大。')
  })

  it('maps line spacing onto line height and paragraph spacing', () => {
    const loose = applied('line_spacing', 200)
    expect(loose.typography.lineHeight).toBe(2)
    expect(loose.typography.paragraphSpacing).toBe(1.5)
    const tight = applied('line_spacing', 145)
    expect(tight.typography.lineHeight).toBe(1.45)
    expect(tight.typography.paragraphSpacing).toBe(1)
    expect(readComfortControl('line_spacing', loose)).toBe(200)
  })

  it('softens a light profile through paper stops that keep contrast', () => {
    expect(readComfortControl('background_softness', day)).toBe(2)
    const bright = applied('background_softness', 0)
    const soft = applied('background_softness', 3)
    expect(bright.colors.background).toBe('#FFFFFF')
    expect(soft.colors.background).toBe('#F4EBDD')
    expect(meetsContrast(day.colors.text, bright.colors.background)).toBe(true)
    expect(meetsContrast(day.colors.text, soft.colors.background)).toBe(true)
    expect(readComfortControl('background_softness', soft)).toBe(3)
  })

  it('softens a dark profile without jumping to white', () => {
    const bright = applied('background_softness', 0, evening)
    const soft = applied('background_softness', 3, evening)
    expect(bright.colors.background).not.toBe('#FFFFFF')
    expect(soft.colors.background).not.toBe('#FFFFFF')
    expect(meetsContrast(evening.colors.text, bright.colors.background)).toBe(true)
    expect(meetsContrast(evening.colors.text, soft.colors.background)).toBe(true)
    expect(readComfortControl('background_softness', evening)).toBe(2)
  })

  it('maps line width from long to short for both languages', () => {
    const long = applied('line_width', 0)
    const short = applied('line_width', 14)
    expect(long.layout.maxCharsPerLineChinese).toBe(40)
    expect(long.layout.maxCharsPerLineEnglish).toBe(80)
    expect(short.layout.maxCharsPerLineChinese).toBe(26)
    expect(short.layout.maxCharsPerLineEnglish).toBe(52)
    expect(readComfortControl('line_width', short)).toBe(14)
    expect(readComfortControl('line_width', day)).toBe(6)
  })
})
