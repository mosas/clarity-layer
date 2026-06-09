# Patch Card: Phase 1.0 — Profile System Baseline

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/36-user-capability-roadmap.md
- docs/37-visual-profiles-roadmap.md

## Goal

Confirm that the four built-in profiles are available through stable APIs and can generate CSS variables.

## Files allowed

- `packages/core/src/profile/presets.ts`
- `packages/core/src/profile/css-generator.ts`
- `tests/profile/css-generator.spec.ts`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- preset IDs
- `profileToCssVariables`

## Requirements

- `day-comfort` exists.
- `evening-soft-dark` exists.
- `middle-age-large-print` exists.
- `low-fatigue-audio-assisted` exists.
- CSS output includes font size, line height, background, text, max width.

## Acceptance

```bash
pnpm test tests/profile/css-generator.spec.ts
pnpm test tests/contracts/public-api.spec.ts
```
