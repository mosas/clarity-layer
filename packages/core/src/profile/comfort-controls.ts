import { relativeLuminance } from '../guardrails/contrast'
import type { ProfilePatch, ReadingProfile } from './schema'

/**
 * Phase A1 comfort controls. Values are control steps, not a second profile.
 * `buildPatchFromComfortControl` turns a step into a ProfilePatch.
 */
export type ComfortControlName =
  | 'text_size'
  | 'line_spacing'
  | 'background_softness'
  | 'line_width'

export interface ComfortControlRange {
  min: number
  max: number
  step: number
  largeStep: number
}

export const COMFORT_CONTROL_RANGES: Record<ComfortControlName, ComfortControlRange> = {
  text_size: { min: 18, max: 30, step: 1, largeStep: 2 },
  line_spacing: { min: 145, max: 200, step: 5, largeStep: 10 },
  background_softness: { min: 0, max: 3, step: 1, largeStep: 1 },
  line_width: { min: 0, max: 14, step: 1, largeStep: 2 },
}

/** Bright → soft paper. Used when the current text is dark. */
const LIGHT_BACKGROUNDS = ['#FFFFFF', '#FAF8F4', '#F7F3EA', '#F4EBDD'] as const
/** Brighter dark → dim. Used when the current text is light, so the page does not flash white. */
const DARK_BACKGROUNDS = ['#243040', '#1A222C', '#121417', '#0C0E11'] as const

const ZH_LONG = 40
const ZH_SHORT = 26
const EN_LONG = 80
const EN_SHORT = 52

function snap(value: number, range: ComfortControlRange): number {
  const clamped = Math.min(range.max, Math.max(range.min, value))
  const steps = Math.round((clamped - range.min) / range.step)
  return range.min + steps * range.step
}

function backgroundsFor(profile: ReadingProfile): readonly string[] {
  return relativeLuminance(profile.colors.text) >= 0.5 ? DARK_BACKGROUNDS : LIGHT_BACKGROUNDS
}

function nearestBackground(profile: ReadingProfile): number {
  const stops = backgroundsFor(profile)
  const current = profile.colors.background.toUpperCase()
  const exact = stops.findIndex(stop => stop === current)
  if (exact >= 0) return exact
  const lum = relativeLuminance(profile.colors.background)
  let best = 0
  let bestGap = Number.POSITIVE_INFINITY
  stops.forEach((stop, index) => {
    const gap = Math.abs(relativeLuminance(stop) - lum)
    if (gap < bestGap) {
      best = index
      bestGap = gap
    }
  })
  return best
}

export function readComfortControl(control: ComfortControlName, profile: ReadingProfile): number {
  const range = COMFORT_CONTROL_RANGES[control]
  switch (control) {
    case 'text_size':
      return snap(profile.typography.fontSize, range)
    case 'line_spacing':
      return snap(Math.round(profile.typography.lineHeight * 100), range)
    case 'background_softness':
      return snap(nearestBackground(profile), range)
    case 'line_width':
      return snap(ZH_LONG - profile.layout.maxCharsPerLineChinese, range)
  }
}

function lineSpacingPatch(value: number): ProfilePatch['patch'] {
  const lineHeight = value / 100
  const t = (lineHeight - 1.45) / (2 - 1.45)
  const paragraphSpacing = Math.round((1 + t * 0.5) * 100) / 100
  return { typography: { lineHeight, paragraphSpacing } }
}

function lineWidthPatch(value: number): ProfilePatch['patch'] {
  const span = ZH_LONG - ZH_SHORT
  const t = value / span
  return {
    layout: {
      maxCharsPerLineChinese: Math.round(ZH_LONG - t * span),
      maxCharsPerLineEnglish: Math.round(EN_LONG - t * (EN_LONG - EN_SHORT)),
    },
  }
}

function explain(control: ComfortControlName, before: number, after: number): string {
  if (before === after) {
    return '已调整。'
  }
  const up = after > before
  switch (control) {
    case 'text_size':
      return up ? '已调整：字更大。' : '已调整：字更小。'
    case 'line_spacing':
      return up ? '已调整：行距更松。' : '已调整：行距更紧。'
    case 'background_softness':
      return up ? '已调整：背景更柔和。' : '已调整：背景更亮。'
    case 'line_width':
      return up ? '已调整：每行更短。' : '已调整：每行更长。'
  }
}

export function buildPatchFromComfortControl(
  control: ComfortControlName,
  value: number | boolean,
  currentProfile: ReadingProfile,
): ProfilePatch {
  const numeric = typeof value === 'number'
    ? snap(value, COMFORT_CONTROL_RANGES[control])
    : readComfortControl(control, currentProfile)
  const before = readComfortControl(control, currentProfile)
  let patch: ProfilePatch['patch']
  switch (control) {
    case 'text_size':
      patch = { typography: { fontSize: numeric } }
      break
    case 'line_spacing':
      patch = lineSpacingPatch(numeric)
      break
    case 'background_softness': {
      const stops = backgroundsFor(currentProfile)
      patch = { colors: { background: stops[numeric] ?? stops[0] ?? '#F7F3EA' } }
      break
    }
    case 'line_width':
      patch = lineWidthPatch(numeric)
      break
  }
  return {
    intent: control,
    patch,
    explanation: explain(control, before, numeric),
  }
}
