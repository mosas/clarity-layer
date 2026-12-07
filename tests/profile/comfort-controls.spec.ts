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
const large = PRESET_PROFILES['middle-age-large-print']!
const fatigue = PRESET_PROFILES['low-fatigue-audio-assisted']!
const presets = [day, evening, large, fatigue]

function applied(
  control: Parameters<typeof buildPatchFromComfortControl>[0],
  value: number | boolean,
  profile = day,
) {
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

  it('maps text clarity onto weight and a theme-safe text color', () => {
    expect(readComfortControl('text_clarity', day)).toBe(450)
    expect(readComfortControl('text_clarity', large)).toBe(600)
    expect(readComfortControl('text_clarity', evening)).toBe(450)

    const clearer = applied('text_clarity', 600)
    expect(clearer.typography.fontWeight).toBe(600)
    expect(clearer.colors.text).toBe('#1F2328')
    const lighter = applied('text_clarity', 400)
    expect(lighter.typography.fontWeight).toBe(400)
    expect(lighter.colors.text).toBe('#3A3A3A')

    expect(applied('text_clarity', 450).colors.text).toBe('#242424')
    expect(applied('text_clarity', 600, large).colors.text).toBe('#1F2328')
    expect(applied('text_clarity', 450, evening).colors.text).toBe('#E6E0D6')
    expect(applied('text_clarity', 600, evening).colors.text).toBe('#F3EDE3')
    expect(applied('text_clarity', 400, evening).colors.text).toBe('#C8C2B8')
    expect(applied('text_clarity', 500, evening).colors.background).toBe(evening.colors.background)

    expect(buildPatchFromComfortControl('text_clarity', 430, day).patch.typography?.fontWeight).toBe(450)
    const held = buildPatchFromComfortControl('text_clarity', false, day)
    expect(held.patch.typography?.fontWeight).toBe(450)
    expect(held.explanation).toBe('已调整。')

    const raised = buildPatchFromComfortControl('text_clarity', 600, day)
    expect(raised.intent).toBe('text_clarity')
    expect(raised.explanation).toBe('已调整：文字更清楚。')
    expect(raised.patch).toEqual({
      typography: { fontWeight: 600 },
      colors: { text: '#1F2328' },
    })
    expect(buildPatchFromComfortControl('text_clarity', 400, day).explanation).toBe('已调整：文字更轻。')

    for (const preset of presets) {
      for (const step of [400, 600]) {
        const patch = buildPatchFromComfortControl('text_clarity', step, preset)
        expect(validatePatch(patch, preset).ok).toBe(true)
        expect(Object.keys(patch.patch).sort()).toEqual(['colors', 'typography'])
      }
    }
  })

  it('keeps text and quote contrast when clarity and background move together', () => {
    for (const preset of presets) {
      for (const clarity of [400, 600]) {
        for (const softness of [0, 3]) {
          const clear = applied('text_clarity', clarity, preset)
          const both = applied('background_softness', softness, clear)
          expect(meetsContrast(both.colors.text, both.colors.background)).toBe(true)
          expect(meetsContrast(both.colors.text, both.colors.quoteBackground)).toBe(true)
          expect(both.colors.link).toBe(preset.colors.link)
        }
      }
    }
  })

  it('maps the listening switch without touching rate or type', () => {
    for (const value of [1, true] as const) {
      const patch = buildPatchFromComfortControl('audio_assist', value, day)
      expect(patch.patch.audio).toEqual({ enabled: true, autoHighlight: true })
      expect(patch.explanation).toBe('已调整：可以朗读当前段落。')
      const on = applyPatch(day, validatePatch(patch, day).adjustedPatch)
      expect(on.audio.rate).toBe(day.audio.rate)
      expect(on.audio.eyeRestMode).toBe(day.audio.eyeRestMode)
      expect(on.typography).toEqual(day.typography)
    }

    for (const value of [0, false] as const) {
      const patch = buildPatchFromComfortControl('audio_assist', value, large)
      expect(patch.patch.audio).toEqual({ enabled: false, autoHighlight: false })
      expect(patch.explanation).toBe('已调整：不再朗读当前段落。')
    }

    const off = applied('audio_assist', 0, large)
    expect(off.audio.enabled).toBe(false)
    expect(off.audio.autoHighlight).toBe(false)
    expect(off.audio.rate).toBe(large.audio.rate)
    expect(off.audio.eyeRestMode).toBe(large.audio.eyeRestMode)
    expect(off.typography.fontWeight).toBe(600)
    expect(off.colors.text).toBe('#1F2328')

    expect(readComfortControl('audio_assist', large)).toBe(1)
    expect(readComfortControl('audio_assist', fatigue)).toBe(1)
    expect(readComfortControl('audio_assist', day)).toBe(0)
  })

  it('maps the eye-rest switch and clamps only an out-of-range interval', () => {
    const onLarge = buildPatchFromComfortControl('eye_rest', 1, large)
    expect(onLarge.patch).toEqual({ audio: { eyeRestMode: true } })
    expect(onLarge.explanation).toBe('已调整：眼睛累时会提醒休息。')
    expect(applied('eye_rest', 1, large).behavior.breakReminderMinutes).toBe(15)

    const offFatigue = buildPatchFromComfortControl('eye_rest', 0, fatigue)
    expect(offFatigue.patch).toEqual({ audio: { eyeRestMode: false } })
    expect(offFatigue.explanation).toBe('已调整：不再提醒休息。')
    const restedOff = applied('eye_rest', 0, fatigue)
    expect(restedOff.audio.eyeRestMode).toBe(false)
    expect(restedOff.behavior.breakReminderMinutes).toBe(11)
    expect(restedOff.audio.enabled).toBe(true)
    expect(restedOff.audio.rate).toBe(0.95)

    const short = { ...day, behavior: { ...day.behavior, breakReminderMinutes: 5 } }
    const fromShort = applied('eye_rest', 1, short)
    expect(fromShort.audio.eyeRestMode).toBe(true)
    expect(fromShort.behavior.breakReminderMinutes).toBe(10)
    const shortOff = applied('eye_rest', 0, fromShort)
    expect(shortOff.audio.eyeRestMode).toBe(false)
    expect(shortOff.behavior.breakReminderMinutes).toBe(10)

    const long = { ...day, behavior: { ...day.behavior, breakReminderMinutes: 60 } }
    expect(applied('eye_rest', 1, long).behavior.breakReminderMinutes).toBe(15)
    expect(applied('eye_rest', 1, day).behavior.breakReminderMinutes).toBe(15)
    expect(applied('eye_rest', 1, evening).behavior.breakReminderMinutes).toBe(13)
    expect(applied('eye_rest', true, day).audio.enabled).toBe(day.audio.enabled)
    expect(applied('eye_rest', false, fatigue).audio.rate).toBe(fatigue.audio.rate)
  })
})
