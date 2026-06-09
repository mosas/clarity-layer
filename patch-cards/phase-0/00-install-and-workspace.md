# Patch Card: Phase 0.0 — Install and Workspace Sanity

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/21-module-boundaries.md
- docs/22-api-registry.md
- docs/30-phase-0-build-stabilization.md

## Goal

Make `pnpm install` complete successfully from the repo root.

## Files allowed

You may modify only:

- `package.json`
- `pnpm-workspace.yaml`
- package-level `package.json` files
- `.npmrc` if needed

## Stable contracts

Do not change:

- public API names
- profile IDs
- intent names
- TypeScript source files unless a package manifest is impossible to fix otherwise

## Requirements

- Workspace packages resolve with `workspace:*`.
- Missing dev dependencies required by existing scripts are added.
- Root scripts remain stable.
- No unnecessary dependencies are added.

## Forbidden

- No source code rewrites.
- No product behavior changes.
- No package renaming.
- No removal of governance files.

## Acceptance

Run:

```bash
pnpm install
pnpm -r list --depth 0
```

Manual check:

- `node_modules` installs without peer-dependency errors that block development.
- All workspace packages appear in `pnpm -r list`.
