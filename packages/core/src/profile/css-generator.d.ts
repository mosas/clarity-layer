import type { ReadingProfile } from './schema';
/**
 * Profile → CSS custom properties.
 *
 * The reader-app's stylesheet only references --clarity-* variables, so
 * applying a new profile is one DOM update on `:root` (or a scoped element).
 */
export declare function profileToCssVariables(profile: ReadingProfile, selector?: string): string;
