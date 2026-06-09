import type { ReadingProfile } from './schema'

/**
 * Profile → CSS custom properties.
 *
 * The reader-app's stylesheet only references --clarity-* variables, so
 * applying a new profile is one DOM update on `:root` (or a scoped element).
 */
export function profileToCssVariables(profile: ReadingProfile, selector = ':root'): string {
  const t = profile.typography
  const l = profile.layout
  const c = profile.colors
  const a = profile.accessibility
  const au = profile.audio

  return `${selector} {
  --clarity-font-zh: ${t.fontFamilyChinese};
  --clarity-font-en: ${t.fontFamilyEnglish};
  --clarity-font-size: ${t.fontSize}px;
  --clarity-font-weight: ${t.fontWeight};
  --clarity-line-height: ${t.lineHeight};
  --clarity-paragraph-spacing: ${t.paragraphSpacing}em;
  --clarity-letter-spacing: ${t.letterSpacing ?? 0}em;

  --clarity-max-zh-chars: ${l.maxCharsPerLineChinese};
  --clarity-max-en-chars: ${l.maxCharsPerLineEnglish};
  --clarity-text-align: ${l.alignment};

  --clarity-bg: ${c.background};
  --clarity-text: ${c.text};
  --clarity-link: ${c.link};
  --clarity-quote-bg: ${c.quoteBackground};
  --clarity-highlight: ${c.highlight};

  --clarity-paragraph-highlight: ${a.currentParagraphHighlight ? '1' : '0'};
  --clarity-large-controls: ${a.largeControls ? '1' : '0'};
  --clarity-reduce-motion: ${a.reduceMotion ? '1' : '0'};

  --clarity-tts-enabled: ${au.enabled ? '1' : '0'};
  --clarity-tts-rate: ${au.rate};
}`
}
