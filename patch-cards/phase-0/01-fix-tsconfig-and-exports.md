# Patch Card: Phase 0.1 — Fix TypeScript Config and Package Exports

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/21-module-boundaries.md
- docs/22-api-registry.md

## Goal

Make TypeScript understand workspace imports and package boundaries.

## Files allowed

You may modify only:

- `tsconfig.base.json`
- package-level `tsconfig.json` files
- package-level `package.json` `exports`, `types`, `main`, and build scripts
- `src/index.ts` barrel files only if exports are missing

## Stable contracts

Do not change:

- names listed in `CONTRACTS.md`
- API names listed in `docs/22-api-registry.md`
- implementation logic unless required to resolve export mismatch

## Requirements

- `@clarity/core` imports resolve.
- `@clarity/ai-controller` imports resolve.
- `@clarity/extractor` imports resolve.
- `@clarity/audio` imports resolve.
- `@clarity/storage` imports resolve.
- `@clarity/shared-ui` imports resolve.

## Forbidden

- No large source rewrites.
- No moving files between packages.
- No new public APIs.

## Acceptance

Run:

```bash
pnpm --filter @clarity/core build
pnpm --filter @clarity/ai-controller build
pnpm --filter @clarity/extractor build
pnpm --filter @clarity/audio build
pnpm --filter @clarity/storage build
```

If one package fails due to actual implementation errors, record them and stop. Do not fix unrelated logic in this card.
