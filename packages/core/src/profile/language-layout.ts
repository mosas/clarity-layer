import type { ReadingProfile } from './schema'

/**
 * Resolve a CSS max-width string for the article body, given the document's
 * language and the profile's per-language line-width preferences.
 */
export function resolveLineWidth(
  lang: 'zh' | 'en' | 'mixed' | string,
  profile: ReadingProfile,
): string {
  const isCJK = lang === 'zh' || lang === 'ja' || lang === 'ko' || lang === 'mixed'
  return isCJK
    ? `${profile.layout.maxCharsPerLineChinese}em`
    : `${profile.layout.maxCharsPerLineEnglish}ch`
}
