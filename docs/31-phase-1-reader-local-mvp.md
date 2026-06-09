# 31 — Phase 1 Reader Local MVP

Phase 1 starts only after Phase 0 is green.

## Goal

Run a local reader experience without the browser extension.

The user should be able to open the playground and see a sample article rendered through a `ReadingProfile`.

## P0 scope

- Playground starts with `pnpm dev:playground`.
- `ReaderView` renders a `ReadingDocument`.
- `ProfileSwitcher` switches the four built-in profiles.
- CSS variables update immediately.
- Current block highlight is visible.
- No extension required.
- No LLM required.

## Non-goals

- Content script extraction
- Chrome load-unpacked
- Cloud AI
- user accounts
- sync
- highlights and notes

## Acceptance

```bash
pnpm dev:playground
```

Manual:

1. Open the local playground URL.
2. Confirm a sample article is visible.
3. Click `Evening Soft Dark`.
4. Confirm background becomes dark.
5. Click `Middle-Age Large Print`.
6. Confirm font becomes larger and wider spaced.
