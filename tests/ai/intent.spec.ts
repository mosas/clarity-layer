import { describe, expect, it } from 'vitest'
import { detectIntent } from '@clarity/ai-controller'

describe('detectIntent', () => {
  const cases: Array<[string, string]> = [
    ['字大一点', 'increase_font_size'],
    ['再大一点的字', 'increase_font_size'],
    ['bigger font please', 'increase_font_size'],
    ['背景太刺眼', 'reduce_glare'],
    ['too bright', 'reduce_glare'],
    ['行距宽一点', 'increase_line_height'],
    ['我眼睛累了', 'low_fatigue_mode'],
    ['eyes are tired', 'low_fatigue_mode'],
    ['switch to night mode', 'switch_to_evening'],
    ['晚上读', 'switch_to_evening'],
    ['read aloud', 'enable_audio'],
    ['朗读', 'enable_audio'],
    ['大字模式', 'large_print_mode'],
  ]
  for (const [input, expected] of cases) {
    it(`maps "${input}" → ${expected}`, () => {
      expect(detectIntent(input)).toBe(expected)
    })
  }
})
