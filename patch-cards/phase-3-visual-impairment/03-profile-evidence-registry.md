# Patch Card: Phase A3.3 — Profile Evidence Registry

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/46-phase-3-visual-profile-evidence.md
- docs/47-phase-3-profile-parameter-registry.md
- docs/48-phase-3-validation-protocol.md

## Goal

Implement a typed evidence registry for Phase 3 visual profiles.

This converts evidence-backed profile definitions into stable typed data.

## Files allowed

- `packages/core/src/profile/phase3-presets.ts`
- `packages/core/src/profile/profile-evidence.ts`
- `packages/core/src/profile/index.ts`
- `tests/profile/phase3-presets.spec.ts`
- `tests/profile/profile-evidence.spec.ts`
- `CONTRACTS.md`
- `docs/22-api-registry.md`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- existing Phase 1/2 preset IDs
- `profileToCssVariables`
- Comfort Tuner APIs

## Requirements

Add typed registry entries for:

```text
high-contrast-low-vision
zoom-reflow-friendly
color-vision-safe
glare-sensitive
narrow-focus
```

Each entry must include:

- target users;
- visual problem;
- evidence references;
- default parameter summary;
- guardrail summary;
- validation checks;
- non-claims.

## Forbidden

- No medical claims.
- No pretending these profiles are clinically validated.
- No adding visual profiles without evidence metadata.
- No LLM calls.

## Acceptance

```bash
pnpm test tests/profile/phase3-presets.spec.ts
pnpm test tests/profile/profile-evidence.spec.ts
pnpm test tests/contracts/public-api.spec.ts
pnpm --filter @clarity/core build
```
