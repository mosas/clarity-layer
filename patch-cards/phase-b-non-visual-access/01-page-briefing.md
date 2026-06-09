# Patch Card: Phase B2.0 — Page Briefing

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/38-non-visual-reading-roadmap.md
- docs/45-semantic-access-mode.md

## Goal

Generate a deterministic page briefing from `ReadingDocument`.

## Files allowed

- `packages/core/src/semantic/page-briefing.ts`
- `packages/core/src/semantic/index.ts`
- `packages/reader-app/src/components/SemanticAccessPanel.tsx`
- `tests/semantic/page-briefing.spec.ts`

## Stable contracts

If adding public semantic types, update:

- `CONTRACTS.md`
- `docs/22-api-registry.md`
- tests/contracts/public-api.spec.ts if needed

## Requirements

Briefing includes:

- page type;
- title;
- number of sections/headings;
- estimated reading time if available;
- available commands;
- warning if no main content found.

## Forbidden

- No LLM required.
- No hallucinated actions.
- No form automation.
- No external network calls.

## Acceptance

```bash
pnpm test tests/semantic/page-briefing.spec.ts
pnpm --filter @clarity/reader-app build
```
