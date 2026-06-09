# Patch Card: Phase A1.2 — Profile Switcher Real

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/37-visual-profiles-roadmap.md
- docs/49-phase-a1-implementation-plan.md

## Goal

Make profile switching work in the reader app.

When the user selects a profile, the article should update immediately through CSS variables.

## Files allowed

- `packages/reader-app/src/components/ProfileSwitcher.tsx`
- `packages/reader-app/src/state/profile.store.ts`
- `packages/reader-app/src/components/ReaderShell.tsx`
- `packages/reader-app/src/styles/profile.css`
- `tests/reader/profile-switcher.spec.tsx`

## Stable contracts

Do not change:

- preset IDs;
- `ReadingProfile`;
- `ProfilePatch`;
- `profileToCssVariables`.

## Requirements

- ProfileSwitcher lists available built-in profiles.
- Clicking a profile updates active profile state.
- Active profile applies CSS variables to reader root.
- Selected profile is marked with visible text, not color alone.
- Keyboard users can reach and activate profile options.

## Accessibility requirements

- Do not use icon-only profile cards.
- Selected state must include text such as `当前使用中` or `Active`.
- Focus state must be visible.
- Profile cards must be keyboard reachable.

## Forbidden

- No direct style mutation on individual text blocks.
- No color-only selected state.
- No LLM calls.
- No storage persistence in this card unless already present.

## Acceptance

```bash
pnpm test tests/reader/profile-switcher.spec.tsx
pnpm test tests/contracts/public-api.spec.ts
pnpm --filter @clarity/reader-app build
```

Manual:

- Open playground.
- Select `Evening Soft Dark`.
- Confirm background and text colors change.
- Select `Day Comfort`.
- Confirm reader returns to light profile.
- Tab through profile cards and activate with keyboard.

## Commit message

```bash
git commit -m "feat(reader): apply profiles through ProfileSwitcher"
```
