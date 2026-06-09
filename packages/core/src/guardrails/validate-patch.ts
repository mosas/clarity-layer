import { PROFILE_LIMITS } from './limits'
import { meetsContrast } from './contrast'
import type { DeepPartial, ProfilePatch, ReadingProfile } from '../profile/schema'

export interface ValidationResult {
  ok: boolean
  errors: string[]
  adjustedPatch: ProfilePatch
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function countLeafFields(obj: unknown, acc = 0): number {
  if (obj === null || typeof obj !== 'object') return acc + 1
  let n = acc
  for (const k of Object.keys(obj as object)) {
    n = countLeafFields((obj as Record<string, unknown>)[k], n)
  }
  return n
}

export function validatePatch(
  patch: ProfilePatch,
  current: ReadingProfile,
): ValidationResult {
  const errors: string[] = []
  const adjusted: DeepPartial<ReadingProfile> = JSON.parse(JSON.stringify(patch.patch))

  // 1. Numeric clamping
  const t = adjusted.typography
  if (t?.fontSize != null) {
    t.fontSize = clamp(t.fontSize, PROFILE_LIMITS.fontSize.min, PROFILE_LIMITS.fontSize.max)
  }
  if (t?.fontWeight != null) {
    t.fontWeight = clamp(t.fontWeight, PROFILE_LIMITS.fontWeight.min, PROFILE_LIMITS.fontWeight.max)
  }
  if (t?.lineHeight != null) {
    t.lineHeight = clamp(t.lineHeight, PROFILE_LIMITS.lineHeight.min, PROFILE_LIMITS.lineHeight.max)
  }
  if (t?.paragraphSpacing != null) {
    t.paragraphSpacing = clamp(
      t.paragraphSpacing,
      PROFILE_LIMITS.paragraphSpacing.min,
      PROFILE_LIMITS.paragraphSpacing.max,
    )
  }
  const l = adjusted.layout
  if (l?.maxCharsPerLineChinese != null) {
    l.maxCharsPerLineChinese = clamp(
      l.maxCharsPerLineChinese,
      PROFILE_LIMITS.maxCharsPerLineChinese.min,
      PROFILE_LIMITS.maxCharsPerLineChinese.max,
    )
  }
  if (l?.maxCharsPerLineEnglish != null) {
    l.maxCharsPerLineEnglish = clamp(
      l.maxCharsPerLineEnglish,
      PROFILE_LIMITS.maxCharsPerLineEnglish.min,
      PROFILE_LIMITS.maxCharsPerLineEnglish.max,
    )
  }
  const au = adjusted.audio
  if (au?.rate != null) {
    au.rate = clamp(au.rate, PROFILE_LIMITS.ttsRate.min, PROFILE_LIMITS.ttsRate.max)
  }
  const b = adjusted.behavior
  if (b?.breakReminderMinutes != null) {
    b.breakReminderMinutes = clamp(
      b.breakReminderMinutes,
      PROFILE_LIMITS.breakReminderMinutes.min,
      PROFILE_LIMITS.breakReminderMinutes.max,
    )
  }

  // 2. Contrast check
  const fg = adjusted.colors?.text ?? current.colors.text
  const bg = adjusted.colors?.background ?? current.colors.background
  if (!meetsContrast(fg, bg, PROFILE_LIMITS.contrastRatio.min)) {
    errors.push(`contrast ratio between ${fg} and ${bg} is below ${PROFILE_LIMITS.contrastRatio.min}:1`)
    delete adjusted.colors?.background
    delete adjusted.colors?.text
  }

  // 3. "Don't rewrite everything"
  if (countLeafFields(adjusted) > PROFILE_LIMITS.maxPatchFields) {
    errors.push(`patch modifies too many fields (limit ${PROFILE_LIMITS.maxPatchFields})`)
  }

  return {
    ok: errors.length === 0,
    errors,
    adjustedPatch: { ...patch, patch: adjusted },
  }
}
