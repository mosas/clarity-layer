import type { ProfilePatch, ReadingProfile } from '../profile/schema';
export interface ValidationResult {
    ok: boolean;
    errors: string[];
    adjustedPatch: ProfilePatch;
}
export declare function validatePatch(patch: ProfilePatch, current: ReadingProfile): ValidationResult;
