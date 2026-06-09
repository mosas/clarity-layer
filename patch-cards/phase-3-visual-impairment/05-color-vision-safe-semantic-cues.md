# Patch Card: Phase A3.5 — Color Vision Safe Semantic Cues

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/46-phase-3-visual-profile-evidence.md
- docs/47-phase-3-profile-parameter-registry.md
- docs/48-phase-3-validation-protocol.md

## Goal

Ensure the Color Vision Safe profile does not rely on color alone for meaning.

## Files allowed

- `packages/reader-app/src/components/ReaderView.tsx`
- `packages/reader-app/src/components/Outline.tsx`
- `packages/reader-app/src/components/ProfileSwitcher.tsx`
- `packages/reader-app/src/components/ComfortTuner.tsx`
- `packages/reader-app/src/styles/profile.css`
- `packages/reader-app/src/styles/comfort-tuner.css`
- `tests/reader/color-vision-safe.spec.tsx`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- existing preset IDs
- Comfort Tuner core APIs

## Requirements

When `color-vision-safe` behavior is active:

- links are underlined;
- active/current section has text or shape cue, not color only;
- selected profile has visible label such as `当前使用中`;
- errors/warnings/success states use text and icon in addition to color;
- toggles expose `已开启` / `已关闭` text;
- focus state is visible without color-only dependence.

## Forbidden

- No red/green-only status.
- No color-only selected state.
- No icon-only state without text.
- No claim to correct color blindness.

## Acceptance

```bash
pnpm test tests/reader/color-vision-safe.spec.tsx
pnpm --filter @clarity/reader-app build
```

Manual:

- Enable Color Vision Safe.
- View UI in grayscale.
- Confirm links, selected profile, active section, and switches remain understandable.
