# Patch Card: Phase 0.4 — Fix Extension Build

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/21-module-boundaries.md
- docs/22-api-registry.md
- docs/35-phase-5-extension-mvp.md

## Goal

Make `@clarity/extension` build successfully as a Manifest V3 extension shell.

## Files allowed

You may modify only:

- `packages/extension/package.json`
- `packages/extension/tsconfig.json`
- `packages/extension/vite.config.ts`
- `packages/extension/src/**`
- `scripts/gen-manifest.ts`
- `scripts/build-extension.ts`

## Stable contracts

Do not change:

- `buildManifest`
- `handleMessage`
- `runExtract`
- extension message type names unless also updating `docs/22-api-registry.md`

## Requirements

- Build produces a `dist` folder.
- Build writes or copies `manifest.json` into `packages/extension/dist`.
- Required permissions remain minimal.
- Content script extraction remains user-action based.

## Forbidden

- No broad required host permission.
- No business logic in extension shell.
- No AI profile generation inside extension package.
- No article rendering in background service worker.

## Acceptance

Run:

```bash
pnpm --filter @clarity/extension build
```

Inspect:

```bash
ls packages/extension/dist
cat packages/extension/dist/manifest.json
```

Confirm manifest has:

```json
"manifest_version": 3
```

and does **not** require broad host access.
