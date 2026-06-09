import type { ReadingProfile } from '@clarity/core'

/**
 * Produce a short, human-friendly explanation of what changed between two
 * profiles. Used as a fallback when the AI itself didn't provide a good one.
 */
export function feedbackFromDiff(before: ReadingProfile, after: ReadingProfile): string {
  const parts: string[] = []
  if (before.typography.fontSize !== after.typography.fontSize)
    parts.push(`字号：${before.typography.fontSize} → ${after.typography.fontSize}`)
  if (before.typography.lineHeight !== after.typography.lineHeight)
    parts.push(`行距：${before.typography.lineHeight} → ${after.typography.lineHeight}`)
  if (before.layout.maxCharsPerLineChinese !== after.layout.maxCharsPerLineChinese)
    parts.push(`中文行宽：${before.layout.maxCharsPerLineChinese} → ${after.layout.maxCharsPerLineChinese} 字`)
  if (before.colors.background !== after.colors.background)
    parts.push(`背景：${before.colors.background} → ${after.colors.background}`)
  if (before.colors.text !== after.colors.text)
    parts.push(`正文颜色：${before.colors.text} → ${after.colors.text}`)
  if (before.audio.enabled !== after.audio.enabled)
    parts.push(after.audio.enabled ? '已开启朗读' : '已关闭朗读')
  return parts.length ? `已调整：${parts.join('；')}。` : '没有变化。'
}
