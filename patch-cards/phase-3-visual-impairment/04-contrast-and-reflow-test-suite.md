# Patch Card: Phase A3.4 — Contrast and Reflow Test Suite

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/46-phase-3-visual-profile-evidence.md
- docs/48-phase-3-validation-protocol.md

## Goal

Add automated tests for Phase 3 contrast, text spacing, and reflow guardrails.

## Files allowed

- `packages/core/src/guardrails/contrast.ts`
- `packages/core/src/guardrails/reflow.ts`
- `packages/core/src/guardrails/text-spacing.ts`
- `tests/profile/phase3-contrast.spec.ts`
- `tests/profile/phase3-reflow.spec.ts`
- `tests/profile/phase3-text-spacing.spec.ts`
- `packages/reader-app/src/styles/profile.css`

## Stable contracts

Do not change:

- `ReadingProfile`
- public profile IDs
- Comfort Tuner control names

## Requirements

Contrast tests:

- body text >= 4.5:1;
- large text >= 3:1;
- high contrast profile prefers >= 7:1 for body text;
- UI boundaries >= 3:1 where applicable.

Reflow tests:

- reader main content supports 320 CSS px equivalent;
- no horizontal body scroll in main reading surface;
- images do not overflow;
- controls remain reachable.

Text spacing tests:

- line height 1.5;
- paragraph spacing 2em;
- letter spacing 0.12em;
- word spacing 0.16em;
- no clipping or hidden content in test fixture.

## Forbidden

- No arbitrary CSS overrides that bypass profile system.
- No lowering contrast to satisfy aesthetics.
- No fixed-width reader shell.

## Acceptance

```bash
pnpm test tests/profile/phase3-contrast.spec.ts
pnpm test tests/profile/phase3-reflow.spec.ts
pnpm test tests/profile/phase3-text-spacing.spec.ts
pnpm --filter @clarity/reader-app build
```
