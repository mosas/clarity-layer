const FONT_ZH = '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';
const FONT_EN = '"Atkinson Hyperlegible", "Inter", "Verdana", system-ui, sans-serif';
/**
 * 四个内置 profile —— 不是主题皮肤，而是“眼睛状态”。
 *
 * 数值来源于产品文档中针对中年视觉疲劳、低视力、夜读、听读场景的设计。
 */
export const PRESET_PROFILES = {
    'day-comfort': {
        id: 'day-comfort',
        name: 'Day Comfort / 白天舒适',
        builtIn: true,
        language: 'auto',
        typography: {
            fontFamilyChinese: FONT_ZH,
            fontFamilyEnglish: FONT_EN,
            fontSize: 21,
            fontWeight: 450,
            lineHeight: 1.7,
            paragraphSpacing: 1.15,
        },
        layout: {
            maxCharsPerLineChinese: 34,
            maxCharsPerLineEnglish: 70,
            alignment: 'left',
            showOutline: true,
            showProgress: true,
        },
        colors: {
            background: '#F7F3EA',
            text: '#242424',
            link: '#3A5F8A',
            quoteBackground: '#EFE7D8',
            highlight: '#F8E08E',
            contrastMode: 'normal',
        },
        accessibility: {
            currentParagraphHighlight: true,
            largeControls: false,
            reduceMotion: false,
            dyslexiaFriendly: false,
            cognitiveSimplify: false,
        },
        audio: {
            enabled: false,
            rate: 1.0,
            autoHighlight: true,
            eyeRestMode: false,
        },
        behavior: {
            breakReminderMinutes: 18,
            autoApplyOnArticlePages: false,
            eveningProfileId: 'evening-soft-dark',
        },
    },
    'evening-soft-dark': {
        id: 'evening-soft-dark',
        name: 'Evening Soft Dark / 夜间柔暗',
        builtIn: true,
        language: 'auto',
        typography: {
            fontFamilyChinese: FONT_ZH,
            fontFamilyEnglish: FONT_EN,
            fontSize: 22,
            fontWeight: 450,
            lineHeight: 1.8,
            paragraphSpacing: 1.25,
        },
        layout: {
            maxCharsPerLineChinese: 30,
            maxCharsPerLineEnglish: 64,
            alignment: 'left',
            showOutline: true,
            showProgress: true,
        },
        colors: {
            background: '#121417',
            text: '#E6E0D6',
            link: '#9EC6F5',
            quoteBackground: '#1B1F25',
            highlight: '#5A4F2A',
            contrastMode: 'normal',
        },
        accessibility: {
            currentParagraphHighlight: true,
            largeControls: false,
            reduceMotion: true,
            dyslexiaFriendly: false,
            cognitiveSimplify: false,
        },
        audio: {
            enabled: false,
            rate: 1.0,
            autoHighlight: true,
            eyeRestMode: false,
        },
        behavior: {
            breakReminderMinutes: 13,
            autoApplyOnArticlePages: false,
        },
    },
    'middle-age-large-print': {
        id: 'middle-age-large-print',
        name: 'Middle-Age Large Print / 中年大字',
        builtIn: true,
        language: 'auto',
        typography: {
            fontFamilyChinese: FONT_ZH,
            fontFamilyEnglish: FONT_EN,
            fontSize: 24,
            fontWeight: 500,
            lineHeight: 1.85,
            paragraphSpacing: 1.35,
        },
        layout: {
            maxCharsPerLineChinese: 28,
            maxCharsPerLineEnglish: 58,
            alignment: 'left',
            showOutline: true,
            showProgress: true,
        },
        colors: {
            background: '#FAF6EC',
            text: '#1F2328',
            link: '#2E5AAC',
            quoteBackground: '#F0E8D4',
            highlight: '#FFE9A8',
            contrastMode: 'high',
        },
        accessibility: {
            currentParagraphHighlight: true,
            largeControls: true,
            reduceMotion: true,
            dyslexiaFriendly: false,
            cognitiveSimplify: false,
        },
        audio: {
            enabled: true,
            rate: 1.0,
            autoHighlight: true,
            eyeRestMode: false,
        },
        behavior: {
            breakReminderMinutes: 15,
            autoApplyOnArticlePages: false,
        },
    },
    'low-fatigue-audio-assisted': {
        id: 'low-fatigue-audio-assisted',
        name: 'Low Fatigue Audio-Assisted / 低疲劳听读',
        builtIn: true,
        language: 'auto',
        typography: {
            fontFamilyChinese: FONT_ZH,
            fontFamilyEnglish: FONT_EN,
            fontSize: 23,
            fontWeight: 450,
            lineHeight: 1.9,
            paragraphSpacing: 1.3,
        },
        layout: {
            maxCharsPerLineChinese: 26,
            maxCharsPerLineEnglish: 56,
            alignment: 'left',
            showOutline: true,
            showProgress: true,
        },
        colors: {
            background: '#F5EFE3',
            text: '#222222',
            link: '#2E5AAC',
            quoteBackground: '#ECE3CF',
            highlight: '#FFE9A8',
            contrastMode: 'normal',
        },
        accessibility: {
            currentParagraphHighlight: true,
            largeControls: true,
            reduceMotion: true,
            dyslexiaFriendly: false,
            cognitiveSimplify: false,
        },
        audio: {
            enabled: true,
            rate: 0.95,
            autoHighlight: true,
            eyeRestMode: true,
        },
        behavior: {
            breakReminderMinutes: 11,
            autoApplyOnArticlePages: false,
        },
    },
};
export const DEFAULT_PROFILE_ID = 'day-comfort';
export function getPreset(id) {
    return PRESET_PROFILES[id] ?? PRESET_PROFILES[DEFAULT_PROFILE_ID];
}
//# sourceMappingURL=presets.js.map