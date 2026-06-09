/**
 * Forward-looking ability state. The MVP only uses `vision`; cognition,
 * language, and motor fields are reserved so the controller's intent
 * vocabulary can later cover them without breaking the schema.
 */
export interface UserAbilityState {
    vision?: {
        presbyopia?: boolean;
        lowVision?: boolean;
        fatigueLevel?: 'low' | 'medium' | 'high';
        sensitiveToGlare?: boolean;
        colorVision?: 'normal' | 'reduced' | 'mono';
    };
    cognition?: {
        simplificationPreferred?: boolean;
        dyslexia?: boolean;
    };
    language?: {
        primary?: string;
        needsTranslation?: boolean;
    };
    motor?: {
        largeTargets?: boolean;
        keyboardOnly?: boolean;
    };
}
