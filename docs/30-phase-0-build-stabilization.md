# 30 — Phase 0 Build Stabilization

## Purpose

Phase 0 is not product development. It is engineering stabilization.

The goal is to turn the generated Clarity Layer repository into a **green baseline**:

```bash
pnpm install
pnpm test
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/extension build
```

All four commands should complete without TypeScript, bundler, dependency, or test-runner errors.

---

## Why this phase exists

The project already has:

- information equality north star
- product vision
- monorepo skeleton
- governance files
- public API contracts
- docs and demo pages

But a generated monorepo is not yet a reliable development platform. Before adding features, we need to resolve mechanical issues:

- workspace dependency wiring
- TypeScript path aliases
- ESM import style
- package `exports`
- Vitest alias resolution
- jsdom / DOM test environment
- extension build outputs
- missing dev dependencies
- package-level build scripts

If we skip this phase, every later coding-agent task will mix feature work with build repair, which creates unnecessary architecture drift.

---

## Phase 0 rule

> No product feature work during Phase 0.

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- `IntentName`
- north star docs
- public API names
- package boundaries
- product copy
- UX behavior

Only fix install, test, typecheck, and build failures.

---

## Stabilization sequence

Phase 0 is split into six patch cards:

```text
00-install-and-workspace.md
01-fix-tsconfig-and-exports.md
02-fix-vitest-alias.md
03-fix-reader-app-build.md
04-fix-extension-build.md
05-green-baseline.md
```

Each patch card should be done as a separate commit.

---

## Success criteria

The phase is complete only when these commands pass:

```bash
pnpm install
pnpm test
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/extension build
```

Optional but recommended:

```bash
pnpm --filter @clarity/playground build
pnpm --filter @clarity/core build
pnpm --filter @clarity/ai-controller build
pnpm --filter @clarity/extractor build
pnpm --filter @clarity/audio build
pnpm --filter @clarity/storage build
```

---

## Review checklist

Before merging Phase 0:

- No public API names were changed without updating `CONTRACTS.md` and `docs/22-api-registry.md`.
- No product behavior was added.
- No new AI provider assumptions were introduced.
- No broad extension permissions were added.
- No package crossed its allowed module boundary.
- Contract tests still exist and pass.
