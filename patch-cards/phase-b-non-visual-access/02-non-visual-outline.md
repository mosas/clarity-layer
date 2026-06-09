# Patch Card: Phase B2.1 — Non-Visual Outline

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/38-non-visual-reading-roadmap.md
- docs/45-semantic-access-mode.md

## Goal

Create a non-visual outline from `ReadingDocument` headings.

## Files allowed

- `packages/core/src/semantic/non-visual-outline.ts`
- `packages/core/src/semantic/index.ts`
- `packages/reader-app/src/components/SemanticAccessPanel.tsx`
- `tests/semantic/non-visual-outline.spec.ts`

## Stable contracts

If adding public semantic types, update:

- `CONTRACTS.md`
- `docs/22-api-registry.md`
- tests/contracts/public-api.spec.ts if needed

## Requirements

- Extract headings in order.
- Preserve heading level.
- Provide stable IDs for jump targets.
- Provide readable labels.
- Support outline numbering.

## Forbidden

- No raw DOM traversal in reader-app.
- No LLM required.
- No visual-only outline.

## Acceptance

```bash
pnpm test tests/semantic/non-visual-outline.spec.ts
pnpm --filter @clarity/reader-app build
```

Manual:

- Enter Semantic Access Mode.
- Request outline.
- Confirm headings are listed in reading order.
