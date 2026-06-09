# Patch Card: Phase A1.3 — Comfort Tuner Live Preview

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/36-user-capability-roadmap.md
- docs/44-comfort-tuner-design.md

## Goal

Add the first version of Comfort Tuner: a direct-manipulation panel that updates the reader live and is itself accessible.

## Files allowed

- `packages/core/src/profile/comfort-controls.ts`
- `packages/core/src/profile/index.ts`
- `packages/reader-app/src/components/ComfortTuner.tsx`
- `packages/reader-app/src/components/ReaderShell.tsx`
- `packages/reader-app/src/state/profile.store.ts`
- `packages/reader-app/src/styles/comfort-tuner.css`
- `tests/profile/comfort-controls.spec.ts`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- existing preset IDs
- `profileToCssVariables`

If adding `ComfortControlName`, export it from core profile index but do not rename existing APIs.

## Functional requirements

Add controls:

```text
字的大小
行与行的距离
背景感觉
每行长度
```

Each control must:

- generate a `ProfilePatch`;
- pass through `validatePatch`;
- update preview profile immediately;
- update visible reader styles immediately;
- avoid unsafe values.

Add actions:

```text
撤回刚才的调整
恢复默认
保存
完成
```

## Accessibility requirements for Comfort Tuner itself

- Control labels must be visible text, not icon-only.
- Minimum target size: 44px.
- Sliders must also have `-` and `+` buttons.
- All controls must be keyboard reachable.
- Slider keyboard support: arrows, shift+arrows, Home, End.
- Current values must be understandable without technical units.
- State must not rely on color alone.
- The tuner must respect active profile typography and contrast.
- Live preview must not cause layout jumps or scroll reset.
- Reduced motion must be respected.
- Screen-reader announcements must be debounced.
- Reset and undo must always be visible.

## Forbidden

- No LLM calls.
- No AIChatBar dependency.
- No icon-only controls.
- No color-only status.
- No CSS strings generated outside profile/core utilities.
- No direct DOM mutation except applying existing CSS-variable mechanism.

## Acceptance

```bash
pnpm test tests/profile/comfort-controls.spec.ts
pnpm test tests/contracts/public-api.spec.ts
pnpm --filter @clarity/reader-app build
```

Manual:

- Open playground.
- Open Comfort Tuner.
- Drag text size.
- Confirm article text changes immediately.
- Use `+` and `-` buttons.
- Confirm changes work without dragging.
- Use keyboard arrows on slider.
- Confirm state does not rely only on color.
- Click reset.
- Confirm profile returns to default.
