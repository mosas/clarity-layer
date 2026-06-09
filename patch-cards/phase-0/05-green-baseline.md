# Patch Card: Phase 0.5 — Green Baseline

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/30-phase-0-build-stabilization.md

## Goal

Confirm the repository is ready for feature development.

This is a verification card. Avoid source changes unless a previous card missed a small integration issue.

## Files allowed

Prefer no code changes.

If absolutely necessary, modify only the smallest number of files required to make the acceptance commands pass.

## Stable contracts

Do not change:

- public API names
- profile IDs
- intent names
- north star docs
- module boundaries

## Required commands

Run from repo root:

```bash
pnpm install
pnpm test
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/extension build
```

Optional:

```bash
pnpm --filter @clarity/playground build
pnpm --filter @clarity/core build
pnpm --filter @clarity/ai-controller build
pnpm --filter @clarity/extractor build
pnpm --filter @clarity/audio build
pnpm --filter @clarity/storage build
```

## Acceptance

All required commands pass.

## Recommended commit

```bash
git commit -m "chore: establish phase 0 green baseline"
```

## After this card

Move to Phase 1:

```text
docs/31-phase-1-reader-local-mvp.md
```
