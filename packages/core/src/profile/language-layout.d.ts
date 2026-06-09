import type { ReadingProfile } from './schema';
/**
 * Resolve a CSS max-width string for the article body, given the document's
 * language and the profile's per-language line-width preferences.
 */
export declare function resolveLineWidth(lang: 'zh' | 'en' | 'mixed' | string, profile: ReadingProfile): string;
