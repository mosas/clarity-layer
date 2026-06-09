# Patch Card: Phase A1.0 — Profile System Baseline

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/36-user-capability-roadmap.md
- docs/44-comfort-tuner-design.md
- docs/49-phase-a1-implementation-plan.md

## Goal

Confirm that the built-in reader profiles are stable, exported, and able to generate CSS variables.

## Files allowed

- `packages/core/src/profile/schema.ts`
- `packages/core/src/profile/presets.ts`
- `packages/core/src/profile/css-generator.ts`
- `packages/core/src/profile/index.ts`
- `tests/profile/css-generator.spec.ts`
- `tests/contracts/public-api.spec.ts`

## Stable contracts

Do not rename:

- `ReadingProfile`
- `ProfilePatch`
- `profileToCssVariables`
- existing profile preset IDs

## Required preset IDs

```text
day-comfort
evening-soft-dark
middle-age-large-print
low-fatigue-audio-assisted
```

Phase A1 primarily uses:

```text
day-comfort
evening-soft-dark
```

The other presets may exist but do not need full Phase A2 behavior yet.

## Requirements

- Built-in profiles are exported from core.
- `profileToCssVariables(profile)` returns CSS variables for:
  - font size;
  - font weight;
  - line height;
  - paragraph spacing if supported;
  - text color;
  - background color;
  - content width / line width;
  - link style if supported.
- CSS variable names are stable and documented in tests.

## Forbidden

- No React code.
- No reader-app-specific logic in core.
- No LLM or AI-controller dependency.
- No hardcoded DOM manipulation.

## Acceptance

```bash
pnpm test tests/profile/css-generator.spec.ts
pnpm test tests/contracts/public-api.spec.ts
pnpm --filter @clarity/core build
```

## Commit message

```bash
git commit -m "feat(core): stabilize profile presets and CSS variables"
```
