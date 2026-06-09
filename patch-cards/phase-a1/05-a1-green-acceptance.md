# Patch Card: Phase A1.5 — Green Acceptance

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/49-phase-a1-implementation-plan.md

## Goal

Verify Phase A1 is complete and green.

This is primarily a validation card. Avoid source changes unless a small integration issue blocks acceptance.

## Files allowed

Prefer no changes.

If needed, modify only the smallest set of files required to pass Phase A1 acceptance.

## Required commands

Run from repo root:

```bash
pnpm test
pnpm --filter @clarity/core build
pnpm --filter @clarity/storage build
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/playground build
```

If extension is still part of baseline:

```bash
pnpm --filter @clarity/extension build
```

## Manual acceptance checklist

- Sample article renders.
- Profile switcher works.
- Comfort Tuner opens.
- Text size changes live.
- Line spacing changes live.
- Background softness changes live.
- Line width changes live.
- `+` and `-` buttons work.
- Keyboard navigation works.
- Selected states are not color-only.
- Reset works.
- Undo works if implemented.
- Save works.
- Reload restores saved profile.
- Reload restores reading position.
- No LLM key is required.
- No network call is required.

## Phase A1 completion statement

Add a short note to the PR or commit body:

```text
Phase A1 establishes the local reader foundation: clean rendering, profile switching, Comfort Tuner live preview, and local profile persistence. It does not implement Phase A3 specialized visual profiles yet.
```

## Acceptance

All required commands pass and manual checklist is complete.

## Commit message

```bash
git commit -m "chore: verify Phase A1 green acceptance"
```
