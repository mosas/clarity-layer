# Patch Card: Phase B1.0 — Semantic Access Entry

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/36-user-capability-roadmap.md
- docs/38-non-visual-reading-roadmap.md
- docs/45-semantic-access-mode.md

## Goal

Add a clearly separate entry point for Semantic Access Mode.

This is not Comfort Tuner. It is the entry into the Non-Visual Access Track.

## Files allowed

- `packages/reader-app/src/components/SemanticAccessButton.tsx`
- `packages/reader-app/src/components/ReaderShell.tsx`
- `packages/reader-app/src/state/semantic-access.store.ts`
- `packages/reader-app/src/styles/semantic-access.css`
- `tests/reader/semantic-access-entry.spec.tsx`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- `ComfortControlName`
- Comfort Tuner APIs

## Requirements

- Add a visible button labeled `语义访问` or `Semantic Access`.
- Button has accessible name and description.
- Button is keyboard reachable.
- Add a keyboard shortcut placeholder, preferably `Alt + Shift + A`.
- Entering the mode sets semantic access state to active.
- Entering the mode does not open Comfort Tuner.
- Provide an initial help message region.

## Forbidden

- No form submission.
- No task automation.
- No CAPTCHA handling beyond future placeholder.
- No screen-reader replacement claims in UI copy.

## Acceptance

```bash
pnpm --filter @clarity/reader-app build
```

Manual:

- Open reader.
- Tab to Semantic Access button.
- Activate with keyboard.
- Confirm Semantic Access state opens.
- Confirm Comfort Tuner does not open.
