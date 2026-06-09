# Patch Card: Phase 1.1 — Clean Reader Rendering

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/36-user-capability-roadmap.md

## Goal

Render a sample `ReadingDocument` in the reader app with clean article typography.

## Files allowed

- `packages/reader-app/src/components/ReaderView.tsx`
- `packages/reader-app/src/components/Block.tsx`
- `packages/reader-app/src/styles/profile.css`
- `apps/playground/src/**`

## Stable contracts

Do not redefine:

- `ReadingDocument`
- `ReadingBlock`
- `InlineNode`

## Requirements

- Render headings, paragraphs, quotes, lists, images, code, divider.
- Body typography comes from CSS variables.
- No hardcoded profile values inside components.
- No original-page DOM parsing in reader-app.

## Acceptance

```bash
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/playground build
```

Manual:

- Open playground.
- Confirm sample article renders cleanly.
