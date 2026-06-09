# Patch Card: Phase 0.3 — Fix Reader App Build

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/21-module-boundaries.md
- docs/22-api-registry.md

## Goal

Make `@clarity/reader-app` build successfully.

## Files allowed

You may modify only:

- `packages/reader-app/package.json`
- `packages/reader-app/tsconfig.json`
- `packages/reader-app/vite.config.ts`
- `packages/reader-app/src/**`
- package exports needed by reader-app imports

## Stable contracts

Do not change:

- `ReadingDocument`
- `ReadingBlock`
- `ReadingProfile`
- `ProfilePatch`
- public APIs from `@clarity/core`
- public APIs from `@clarity/ai-controller`

## Requirements

- `ReaderView` compiles.
- `ProfileSwitcher` compiles.
- `AIChatBar` compiles.
- `AudioControls` compiles.
- Zustand stores compile.
- CSS files are imported correctly.

## Forbidden

- No direct `chrome.*` calls in reader-app.
- No redefining core types inside reader-app.
- No parsing original page DOM inside reader-app.
- No LLM provider implementation in reader-app.

## Acceptance

Run:

```bash
pnpm --filter @clarity/reader-app build
pnpm test tests/contracts/public-api.spec.ts
```

Manual optional:

```bash
pnpm dev:reader
```

Open the page and confirm the demo article renders.
