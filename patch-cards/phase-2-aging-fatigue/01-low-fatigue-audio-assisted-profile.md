# Patch Card: Phase 2.1 — Low Fatigue Audio-Assisted Profile

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/37-visual-profiles-roadmap.md

## Goal

Make `low-fatigue-audio-assisted` activate the low-fatigue reading loop.

## Files allowed

- `packages/core/src/profile/presets.ts`
- `packages/reader-app/src/components/AudioControls.tsx`
- `packages/reader-app/src/components/EyeRestOverlay.tsx`
- `packages/reader-app/src/hooks/useEyeRest.ts`

## Stable contracts

Do not change:

- profile ID `low-fatigue-audio-assisted`
- `TTSQueue`
- `EyeRestTimer`
- `ReadingProfile`

## Requirements

- Profile has `audio.enabled = true`.
- Profile has `audio.eyeRestMode = true`.
- Reader app shows audio controls when audio is enabled.
- Eye-rest overlay can be triggered in local mode.

## Acceptance

```bash
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/audio build
```
