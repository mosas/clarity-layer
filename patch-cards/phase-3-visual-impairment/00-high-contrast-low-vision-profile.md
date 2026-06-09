# Patch Card: Phase 3.0 — High Contrast Low Vision Profile

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/37-visual-profiles-roadmap.md
- docs/43-roadmap-evidence-matrix.md

## Goal

Add or refine a high-contrast low-vision profile without breaking existing profiles.

## Files allowed

- `packages/core/src/profile/presets.ts`
- `packages/core/src/guardrails/contrast.ts`
- `packages/core/src/guardrails/validate-patch.ts`
- `tests/ai/guardrails.spec.ts`
- `tests/profile/css-generator.spec.ts`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- existing preset IDs

## Requirements

- Contrast should meet or exceed AA threshold.
- Prefer stronger font weight.
- Links should remain visibly distinguishable.
- Large controls should be enabled.

## Acceptance

```bash
pnpm test tests/ai/guardrails.spec.ts
pnpm test tests/profile/css-generator.spec.ts
pnpm test tests/contracts/public-api.spec.ts
```
