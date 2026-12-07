# Patch Card: Phase 2.0 — Middle-Age Large Print Profile

## Status

Done on `main` (`bfed091`). The preset lock is `tests/profile/css-generator.spec.ts`. Further A2 work follows `docs/50-phase-a2-implementation-plan.md`. Do not retune this preset in later A2 slices.

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/37-visual-profiles-roadmap.md
- docs/40-user-evidence-report.md

## Goal

Make `middle-age-large-print` feel meaningfully different from normal reader profiles.

## Files allowed

- `packages/core/src/profile/presets.ts`
- `tests/profile/css-generator.spec.ts`

## Stable contracts

Do not change:

- profile ID `middle-age-large-print`
- `ReadingProfile`
- `ProfilePatch`

## Requirements

Profile should emphasize:

- larger font size
- heavier font weight
- increased line height
- shorter line width
- warm background
- current paragraph highlight
- large controls

## Acceptance

```bash
pnpm test tests/profile/css-generator.spec.ts
pnpm test tests/contracts/public-api.spec.ts
```
