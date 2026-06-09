# Patch Card: Phase 3.1 — Color Vision Safe Profile

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/37-visual-profiles-roadmap.md

## Goal

Add support for a color-vision-safe reader profile or behavior flag.

## Files allowed

- `packages/core/src/profile/schema.ts`
- `packages/core/src/profile/presets.ts`
- `packages/core/src/profile/css-generator.ts`
- `packages/reader-app/src/styles/profile.css`
- `tests/profile/css-generator.spec.ts`

## Stable contracts

If adding a new profile field, update:

- `CONTRACTS.md`
- `docs/22-api-registry.md`
- contract tests if needed

## Requirements

- Links are visually distinguishable without relying only on color.
- Status indicators must support text/icon/pattern in future UI.
- Reader styles should not encode meaning by color alone.

## Forbidden

- Do not claim to correct color blindness.
- Do not rely only on hue changes.

## Acceptance

```bash
pnpm test tests/profile/css-generator.spec.ts
pnpm --filter @clarity/reader-app build
```
