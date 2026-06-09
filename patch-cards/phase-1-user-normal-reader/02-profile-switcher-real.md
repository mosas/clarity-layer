# Patch Card: Phase 1.2 — Profile Switcher Works

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/36-user-capability-roadmap.md
- docs/37-visual-profiles-roadmap.md

## Goal

When the user clicks a profile card, the reader updates visually immediately.

## Files allowed

- `packages/reader-app/src/components/ProfileSwitcher.tsx`
- `packages/reader-app/src/state/profile.store.ts`
- `packages/reader-app/src/styles/profile.css`

## Stable contracts

Do not change:

- preset IDs
- `ReadingProfile`
- `profileToCssVariables`

## Requirements

- ProfileSwitcher lists built-in profiles.
- Clicking a profile updates active profile.
- CSS variables are applied to the reader root.
- Active profile is visually marked.

## Acceptance

```bash
pnpm --filter @clarity/reader-app build
pnpm test tests/contracts/public-api.spec.ts
```

Manual:

- Open playground.
- Click `Evening Soft Dark`.
- Confirm dark background.
- Click `Day Comfort`.
- Confirm warm light background.
