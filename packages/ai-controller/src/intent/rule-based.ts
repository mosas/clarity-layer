/**
 * 规则兜底：覆盖最高频的中文/英文表达。
 *
 * 即使 LLM 不可用、网络不通、用户没配 API key，产品也始终可用。
 */
import type { ProfilePatch } from '@clarity/core'

export type IntentName =
  | 'increase_font_size'
  | 'decrease_font_size'
  | 'increase_line_height'
  | 'decrease_line_height'
  | 'narrow_content_width'
  | 'widen_content_width'
  | 'reduce_glare'
  | 'increase_contrast'
  | 'switch_to_evening'
  | 'switch_to_day'
  | 'enable_audio'
  | 'disable_audio'
  | 'low_fatigue_mode'
  | 'large_print_mode'

interface Rule {
  intent: IntentName
  patterns: RegExp[]
}

export const INTENT_RULES: Rule[] = [
  {
    intent: 'increase_font_size',
    patterns: [
      /字.{0,4}(大|再大|更大)/,
      /(放大|大一点|大一些|大点)/,
      /\b(bigger|larger)\b.*\b(font|text)?\b/i,
      /\bincrease\b.*\bfont\b/i,
    ],
  },
  {
    intent: 'decrease_font_size',
    patterns: [
      /字.{0,4}(小|再小|更小)/,
      /(缩小|小一点|小一些|小点)/,
      /\b(smaller)\b.*\b(font|text)?\b/i,
    ],
  },
  {
    intent: 'increase_line_height',
    patterns: [
      /行距.{0,4}(宽|大|松|再宽)/,
      /(松一点|宽松)/,
      /\bline (spacing|height)\b.*\b(wider|more|increase)\b/i,
    ],
  },
  {
    intent: 'decrease_line_height',
    patterns: [
      /行距.{0,4}(窄|小|紧)/,
      /\bline (spacing|height)\b.*\b(tighter|less|decrease)\b/i,
    ],
  },
  {
    intent: 'narrow_content_width',
    patterns: [
      /(窄一点|窄一些|宽度.{0,4}小|每行.{0,4}短)/,
      /\b(narrower|narrow)\b/i,
    ],
  },
  {
    intent: 'widen_content_width',
    patterns: [
      /(宽一点|宽一些|每行.{0,4}长)/,
      /\b(wider)\b/i,
    ],
  },
  {
    intent: 'reduce_glare',
    patterns: [
      /(太亮|刺眼|背景.{0,4}(亮|刺眼|柔和)|柔和一点)/,
      /\b(too bright|glare|softer background)\b/i,
    ],
  },
  {
    intent: 'increase_contrast',
    patterns: [
      /(对比.{0,4}强|看不清|颜色太浅)/,
      /\b(higher|more) contrast\b/i,
    ],
  },
  {
    intent: 'switch_to_evening',
    patterns: [
      /(晚上|夜间|夜里|夜读|夜晚)/,
      /\b(night|evening|dark)\b.*\b(mode)?\b/i,
    ],
  },
  {
    intent: 'switch_to_day',
    patterns: [
      /(白天|日间|换回白天)/,
      /\b(day|light)\b.*\b(mode)?\b/i,
    ],
  },
  {
    intent: 'enable_audio',
    patterns: [
      /(朗读|读给我听|开始读|播放)/,
      /\b(read aloud|listen|play tts|start reading)\b/i,
    ],
  },
  {
    intent: 'disable_audio',
    patterns: [
      /(停止朗读|别读了|关掉朗读|安静)/,
      /\b(stop reading|stop tts|silence)\b/i,
    ],
  },
  {
    intent: 'low_fatigue_mode',
    patterns: [
      /(眼睛.{0,4}累|累了|不想费眼|轻松一点|舒服一点)/,
      /\b(eyes? (are )?tired|low fatigue|easier on the eyes)\b/i,
    ],
  },
  {
    intent: 'large_print_mode',
    patterns: [
      /(大字|超大字|父母用|给老人看)/,
      /\b(large print|big print)\b/i,
    ],
  },
]

export function detectIntent(text: string): IntentName | null {
  for (const rule of INTENT_RULES) {
    if (rule.patterns.some(p => p.test(text))) return rule.intent
  }
  return null
}

/** Static patch templates per intent. The generator clamps & validates later. */
export function buildPatchFromIntent(intent: IntentName): ProfilePatch {
  const map: Record<IntentName, ProfilePatch> = {
    increase_font_size: {
      intent,
      patch: { typography: { fontSize: 24 } },
      explanation: '已把正文字号调大。',
    },
    decrease_font_size: {
      intent,
      patch: { typography: { fontSize: 19 } },
      explanation: '已把正文字号调小。',
    },
    increase_line_height: {
      intent,
      patch: { typography: { lineHeight: 1.9 } },
      explanation: '已把行距拉松。',
    },
    decrease_line_height: {
      intent,
      patch: { typography: { lineHeight: 1.55 } },
      explanation: '已把行距收紧。',
    },
    narrow_content_width: {
      intent,
      patch: { layout: { maxCharsPerLineChinese: 28, maxCharsPerLineEnglish: 58 } },
      explanation: '已把正文行宽收窄，每行更短，更容易追行。',
    },
    widen_content_width: {
      intent,
      patch: { layout: { maxCharsPerLineChinese: 36, maxCharsPerLineEnglish: 74 } },
      explanation: '已把正文行宽放宽。',
    },
    reduce_glare: {
      intent,
      patch: { colors: { background: '#F7F1E6', text: '#242424' } },
      explanation: '已切换到暖纸色背景，降低纯白眩光。',
    },
    increase_contrast: {
      intent,
      patch: { colors: { background: '#FFFFFF', text: '#0A0A0A', contrastMode: 'high' } },
      explanation: '已提高对比度。',
    },
    switch_to_evening: {
      intent,
      patch: {
        colors: { background: '#121417', text: '#E6E0D6', link: '#9EC6F5' },
        accessibility: { reduceMotion: true },
      },
      explanation: '已切换到夜间柔暗模式。',
    },
    switch_to_day: {
      intent,
      patch: { colors: { background: '#F7F3EA', text: '#242424' } },
      explanation: '已切换回白天舒适模式。',
    },
    enable_audio: {
      intent,
      patch: { audio: { enabled: true } },
      explanation: '已开启朗读。',
    },
    disable_audio: {
      intent,
      patch: { audio: { enabled: false } },
      explanation: '已关闭朗读。',
    },
    low_fatigue_mode: {
      intent,
      patch: {
        typography: { fontSize: 24, lineHeight: 1.85 },
        layout: { maxCharsPerLineChinese: 28 },
        colors: { background: '#F7F1E6', text: '#242424' },
        audio: { enabled: true },
        behavior: { breakReminderMinutes: 12 },
      },
      explanation: '已切换到低疲劳模式：增大字号，拉松行距，收窄行宽，并显示朗读按钮。',
    },
    large_print_mode: {
      intent,
      patch: {
        typography: { fontSize: 28, fontWeight: 500, lineHeight: 1.85 },
        layout: { maxCharsPerLineChinese: 24, maxCharsPerLineEnglish: 54 },
      },
      explanation: '已切换到大字模式。',
    },
  }
  return map[intent]
}
