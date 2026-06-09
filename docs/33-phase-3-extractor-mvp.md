# 33 — Phase 3 Extractor MVP

## Goal

Turn article-like HTML into `ReadingDocument` reliably enough for playground and basic extension extraction.

## P0 supported blocks

- `heading`
- `paragraph`
- `quote`
- `list`
- `image`
- `code`
- `table`
- `divider`

## Required functions

```ts
extractArticle(doc: Document, sourceUrl: string): ReadingDocument
htmlToBlocks(html: string): ReadingBlock[]
extractMetadata(doc: Document, sourceUrl: string): ReadingDocumentMeta
cleanForExtraction(doc: Document): Document
```

## Non-goals

- perfect extraction on all websites
- dynamic SPAs
- paywalls
- social media feeds
- PDF parsing

## Acceptance

```bash
pnpm test tests/extraction/extraction.spec.ts
pnpm --filter @clarity/extractor build
pnpm --filter @clarity/playground build
```

Manual:

1. Open playground.
2. Confirm sample article is converted into semantic blocks.
3. Confirm headings appear in outline.
4. Confirm paragraphs render in reader view.
