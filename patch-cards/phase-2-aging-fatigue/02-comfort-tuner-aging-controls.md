# Patch Card: Phase A2.2 — Comfort Tuner Aging Controls

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/37-visual-profiles-roadmap.md
- docs/44-comfort-tuner-design.md
- docs/40-user-evidence-report.md

## Goal

Extend Comfort Tuner for aging vision, presbyopia, and fatigue users while keeping the tuner itself low-burden and accessible.

## Files allowed

- `packages/core/src/profile/comfort-controls.ts`
- `packages/reader-app/src/components/ComfortTuner.tsx`
- `packages/reader-app/src/components/AudioControls.tsx`
- `packages/reader-app/src/components/EyeRestOverlay.tsx`
- `packages/reader-app/src/state/profile.store.ts`
- `packages/reader-app/src/styles/comfort-tuner.css`
- `tests/profile/comfort-controls.spec.ts`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- existing preset IDs
- public APIs outside the comfort-controls additions

## Requirements

Add controls:

```text
文字清晰度
需要时可以朗读当前段落
眼睛累时提醒我休息一下
```

Behavior:

- `文字清晰度` maps to font weight and text color within safe bounds.
- audio switch maps to `audio.enabled` and `audio.autoHighlight`.
- eye-rest switch maps to `audio.eyeRestMode` or existing profile behavior field.
- all changes preview live.

## Accessibility requirements

- Switches must expose `已开启` / `已关闭` text, not color alone.
- All added controls must be at least 44px target size.
- All added controls must be keyboard reachable.
- Tuner typography must follow active profile.
- Eye-rest preview must not flash or jump.
- Screen reader announcements must be polite and debounced.

## Forbidden

- No medical claims.
- No automatic diagnosis.
- No LLM calls.
- No prompt-first UI.
- No hidden audio autoplay without user action.

## Acceptance

```bash
pnpm test tests/profile/comfort-controls.spec.ts
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/audio build
```

Manual:

- Open Middle-Age Large Print.
- Adjust text clarity.
- Confirm text becomes visibly clearer.
- Turn on audio assist.
- Confirm audio controls appear.
- Turn on eye-rest.
- Confirm overlay can be triggered without flashing or layout jump.
