/**
 * ReadingProfile is the single source of truth for how a page is rendered
 * for a given user in a given state. AI never writes CSS — it returns a
 * validated ProfilePatch over this schema.
 */
export type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
export type ProfileLanguage = 'auto' | 'zh' | 'en' | 'mixed';
export interface ProfileTypography {
    fontFamilyChinese: string;
    fontFamilyEnglish: string;
    fontSize: number;
    fontWeight: number;
    lineHeight: number;
    paragraphSpacing: number;
    letterSpacing?: number;
}
export interface ProfileLayout {
    maxCharsPerLineChinese: number;
    maxCharsPerLineEnglish: number;
    alignment: 'left' | 'start';
    showOutline: boolean;
    showProgress: boolean;
}
export interface ProfileColors {
    background: string;
    text: string;
    link: string;
    quoteBackground: string;
    highlight: string;
    contrastMode: 'normal' | 'high';
}
export interface ProfileAccessibility {
    currentParagraphHighlight: boolean;
    largeControls: boolean;
    reduceMotion: boolean;
    dyslexiaFriendly: boolean;
    cognitiveSimplify: boolean;
}
export interface ProfileAudio {
    enabled: boolean;
    rate: number;
    voice?: string;
    autoHighlight: boolean;
    eyeRestMode: boolean;
}
export interface ProfileBehavior {
    breakReminderMinutes: number;
    autoApplyOnArticlePages: boolean;
    eveningProfileId?: string;
}
export interface ReadingProfile {
    id: string;
    name: string;
    builtIn: boolean;
    language: ProfileLanguage;
    typography: ProfileTypography;
    layout: ProfileLayout;
    colors: ProfileColors;
    accessibility: ProfileAccessibility;
    audio: ProfileAudio;
    behavior: ProfileBehavior;
}
export interface ProfilePatch {
    intent: string;
    patch: DeepPartial<ReadingProfile>;
    explanation: string;
}
