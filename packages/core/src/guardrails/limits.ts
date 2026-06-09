export const PROFILE_LIMITS = {
  fontSize:               { min: 16,  max: 36 },
  fontWeight:             { min: 300, max: 700 },
  lineHeight:             { min: 1.4, max: 2.1 },
  paragraphSpacing:       { min: 0.6, max: 1.6 },
  maxCharsPerLineChinese: { min: 20,  max: 40 },
  maxCharsPerLineEnglish: { min: 50,  max: 80 },
  contrastRatio:          { min: 4.5 },
  ttsRate:                { min: 0.7, max: 1.5 },
  breakReminderMinutes:   { min: 5,   max: 60 },
  /** Max fields a single AI patch may touch — prevents "silent rewrite". */
  maxPatchFields: 8,
} as const
