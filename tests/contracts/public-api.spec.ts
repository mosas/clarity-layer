import { describe, expect, it } from 'vitest'

import {
  PRESET_PROFILES,
  DEFAULT_PROFILE_ID,
  getPreset,
  profileToCssVariables,
  resolveLineWidth,
  buildPatchFromComfortControl,
  readComfortControl,
  COMFORT_CONTROL_RANGES,
  contrastRatio,
  meetsContrast,
  validatePatch,
  blocksToMarkdown,
} from '@clarity/core'

import {
  detectIntent,
  buildPatchFromIntent,
  generatePatch,
  applyPatch,
  feedbackFromDiff,
} from '@clarity/ai-controller'

import {
  extractArticle,
  htmlToBlocks,
  extractMetadata,
  cleanForExtraction,
} from '@clarity/extractor'

import {
  WebSpeechDriver,
  TTSQueue,
  HighlightSync,
  EyeRestTimer,
} from '@clarity/audio'

import {
  createStorage,
  ProfilesStore,
  SiteRulesStore,
  ReadingPositionStore,
  HighlightsStore,
  MY_READING_PROFILE_ID,
  MY_READING_PROFILE_NAME,
  createProfileStorage,
  saveMyReadingProfile,
  loadSavedReadingProfile,
  setActiveReadingProfile,
  resetSavedReadingProfile,
} from '@clarity/storage'

/**
 * Contract tests intentionally check names, not deep behavior.
 * They prevent low-level coding agents from casually renaming public APIs.
 */
describe('public API contract', () => {
  it('exports stable core profile API', () => {
    expect(DEFAULT_PROFILE_ID).toBe('day-comfort')
    expect(PRESET_PROFILES['day-comfort']).toBeDefined()
    expect(PRESET_PROFILES['evening-soft-dark']).toBeDefined()
    expect(PRESET_PROFILES['middle-age-large-print']).toBeDefined()
    expect(PRESET_PROFILES['low-fatigue-audio-assisted']).toBeDefined()
    expect(getPreset('day-comfort').id).toBe('day-comfort')
    expect(getPreset('missing-preset').id).toBe(DEFAULT_PROFILE_ID)
    expect(typeof profileToCssVariables).toBe('function')
    expect(typeof resolveLineWidth).toBe('function')
    expect(typeof buildPatchFromComfortControl).toBe('function')
    expect(typeof readComfortControl).toBe('function')
    expect(Object.keys(COMFORT_CONTROL_RANGES).sort()).toEqual([
      'audio_assist',
      'background_softness',
      'eye_rest',
      'line_spacing',
      'line_width',
      'text_clarity',
      'text_size',
    ])
    expect(Object.keys(PRESET_PROFILES).sort()).toEqual([
      'day-comfort',
      'evening-soft-dark',
      'low-fatigue-audio-assisted',
      'middle-age-large-print',
    ])
  })

  it('exports stable core guardrail API', () => {
    expect(typeof contrastRatio).toBe('function')
    expect(typeof meetsContrast).toBe('function')
    expect(typeof validatePatch).toBe('function')
  })

  it('exports stable core document API', () => {
    expect(typeof blocksToMarkdown).toBe('function')
  })

  it('exports stable ai-controller API', () => {
    expect(typeof detectIntent).toBe('function')
    expect(typeof buildPatchFromIntent).toBe('function')
    expect(typeof generatePatch).toBe('function')
    expect(typeof applyPatch).toBe('function')
    expect(typeof feedbackFromDiff).toBe('function')
  })

  it('exports stable extractor API', () => {
    expect(typeof extractArticle).toBe('function')
    expect(typeof htmlToBlocks).toBe('function')
    expect(typeof extractMetadata).toBe('function')
    expect(typeof cleanForExtraction).toBe('function')
  })

  it('exports stable audio API', () => {
    expect(typeof WebSpeechDriver).toBe('function')
    expect(typeof TTSQueue).toBe('function')
    expect(typeof HighlightSync).toBe('function')
    expect(typeof EyeRestTimer).toBe('function')
  })

  it('exports stable storage API', () => {
    expect(typeof createStorage).toBe('function')
    expect(typeof ProfilesStore).toBe('function')
    expect(typeof SiteRulesStore).toBe('function')
    expect(typeof ReadingPositionStore).toBe('function')
    expect(typeof HighlightsStore).toBe('function')
    expect(MY_READING_PROFILE_ID).toBe('my-reading-profile')
    expect(MY_READING_PROFILE_NAME).toBe('我的阅读方式')
    expect(typeof createProfileStorage).toBe('function')
    expect(typeof saveMyReadingProfile).toBe('function')
    expect(typeof loadSavedReadingProfile).toBe('function')
    expect(typeof setActiveReadingProfile).toBe('function')
    expect(typeof resetSavedReadingProfile).toBe('function')
  })
})
