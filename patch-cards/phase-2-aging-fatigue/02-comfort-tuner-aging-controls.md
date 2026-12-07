# Patch Card: Phase A2.2 — Comfort Tuner Aging Controls

## Status

Implemented. Slices A2.0–A2.3 are in the working tree. The control mapping remains `docs/50-phase-a2-implementation-plan.md`. The user-session gate in `docs/51-phase-a2-test-plan.md` is still open.

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/50-phase-a2-implementation-plan.md
- docs/51-phase-a2-test-plan.md
- docs/44-comfort-tuner-design.md
- docs/22-api-registry.md

## Goal

Extend Comfort Tuner for aging vision, presbyopia, and fatigue users while keeping the tuner itself low-burden and accessible.

## Files allowed

Slice A2.1, before this card:

- `packages/core/src/profile/comfort-controls.ts`
- `docs/22-api-registry.md`
- `tests/profile/comfort-controls.spec.ts`
- `tests/contracts/public-api.spec.ts`

This card (slice A2.2):

- `packages/reader-app/src/components/ComfortTuner.tsx`
- `packages/reader-app/src/components/AudioControls.tsx`
- `packages/reader-app/src/styles/comfort-tuner.css`
- `tests/reader/comfort-tuner.spec.tsx`
- `tests/reader/eye-rest.spec.tsx`
- `tests/reader/reader-chrome.spec.tsx`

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

Behavior is the control specification in `docs/50-phase-a2-implementation-plan.md`:

- `文字清晰度` maps weight `400–600` and the light-page or dark-page text ramp.
- The listening switch maps to `audio.enabled` and `audio.autoHighlight`, and does not start speech.
- The rest switch maps to `audio.eyeRestMode`. Minutes change only when they fall outside `10–15` while the switch turns on.
- Turning listening off calls the existing `TTSQueue.pause()`.
- All three preview live. The rest overlay stays hidden until its timer fires.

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
pnpm test tests/reader/comfort-tuner.spec.tsx
pnpm test tests/reader/eye-rest.spec.tsx
pnpm test tests/contracts/public-api.spec.ts
```

Manual checklist: `docs/51-phase-a2-test-plan.md`, Layer 3.
