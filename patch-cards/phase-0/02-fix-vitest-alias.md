# Patch Card: Phase 0.2 — Fix Vitest Alias and Contract Tests

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/22-api-registry.md
- docs/23-low-model-development.md

## Goal

Make tests run with workspace aliases and pass the public API contract test.

## Files allowed

You may modify only:

- `vitest.config.ts`
- `tests/contracts/public-api.spec.ts`
- package barrel exports required by the contract test
- test setup files if needed

## Stable contracts

Do not change contract expectations unless the current code intentionally uses different public API names. If contract expectations must change, update:

- `CONTRACTS.md`
- `docs/22-api-registry.md`
- `tests/contracts/public-api.spec.ts`

Explain why.

## Requirements

- Vitest resolves all `@clarity/*` imports.
- `tests/contracts/public-api.spec.ts` runs.
- Existing intent / guardrail / css-generator tests still run.

## Forbidden

- No feature implementation.
- No renaming source APIs just to satisfy the test without checking contracts.
- No deleting contract tests.

## Acceptance

Run:

```bash
pnpm test tests/contracts/public-api.spec.ts
pnpm test
```
