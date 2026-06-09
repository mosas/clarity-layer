# Patch Card: Phase 3.2 — Reflow / Zoom Friendly Profile

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/37-visual-profiles-roadmap.md

## Goal

Ensure the reader remains usable when zoomed significantly.

## Files allowed

- `packages/reader-app/src/styles/profile.css`
- `packages/reader-app/src/components/ReaderView.tsx`
- `packages/reader-app/src/components/Outline.tsx`
- `packages/reader-app/src/components/AudioControls.tsx`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ReadingDocument`
- package public APIs

## Requirements

- Article body remains single-column.
- Images do not overflow horizontally.
- Outline collapses or stacks on narrow width.
- Controls remain reachable.
- No body-level horizontal scroll in reader mode.

## Acceptance

```bash
pnpm --filter @clarity/reader-app build
```

Manual:

- Open playground.
- Browser zoom to 200% and 300%.
- Confirm no horizontal body scroll is required to read text.
