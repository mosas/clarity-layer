# Patch Card: Phase A1.3 — Comfort Tuner Live Preview

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/44-comfort-tuner-design.md
- docs/49-phase-a1-implementation-plan.md

## Goal

Implement the first usable Comfort Tuner.

This is the core Phase A1 product experience:

```text
open tuner
→ adjust simple controls
→ article updates live
→ reset / undo / save later
```

## Files allowed

- `packages/core/src/profile/comfort-controls.ts`
- `packages/core/src/profile/index.ts`
- `packages/reader-app/src/components/ComfortTuner.tsx`
- `packages/reader-app/src/components/ReaderShell.tsx`
- `packages/reader-app/src/state/profile.store.ts`
- `packages/reader-app/src/styles/comfort-tuner.css`
- `tests/profile/comfort-controls.spec.ts`
- `tests/reader/comfort-tuner.spec.tsx`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- preset IDs
- `profileToCssVariables`

If adding `ComfortControlName`, export it from core profile index without renaming existing APIs.

## Core controls

Add these Phase A1 controls:

```text
字的大小 / Text Size
行与行的距离 / Line Spacing
背景感觉 / Background Softness
每行长度 / Line Width
```

## Required architecture

Use this flow:

```text
ComfortControlName + value
→ buildPatchFromComfortControl
→ validatePatch
→ applyPatch
→ preview profile
→ CSS variables update
```

Do not create a separate settings model.

## Accessibility requirements

- Visible text labels, no icon-only controls.
- Minimum target size: 44px.
- Sliders must also have `-` and `+` buttons.
- Keyboard support for controls.
- State cannot rely on color alone.
- Reset and undo controls visible.
- Live preview must not reset scroll position.
- Live preview must not flash.
- Screen-reader announcement should be debounced or minimal.

## Required actions

```text
撤回刚才的调整 / Undo
恢复默认 / Reset
完成 / Done
```

Save can be implemented in A1.4 if not ready here.

## Forbidden

- No LLM calls.
- No AIChatBar dependency.
- No CSS strings generated directly in React components.
- No uncontrolled arbitrary color picker.
- No unsafe low-contrast combinations.

## Acceptance

```bash
pnpm test tests/profile/comfort-controls.spec.ts
pnpm test tests/reader/comfort-tuner.spec.tsx
pnpm test tests/contracts/public-api.spec.ts
pnpm --filter @clarity/reader-app build
```

Manual:

- Open playground.
- Open Comfort Tuner.
- Adjust text size by slider and by `+` / `-` buttons.
- Confirm article updates immediately.
- Adjust line spacing.
- Confirm line spacing updates immediately.
- Adjust background softness.
- Confirm background changes without flashing.
- Adjust line width.
- Confirm reading column changes without layout break.
- Click reset.
- Confirm default profile values return.

## Commit message

```bash
git commit -m "feat(reader): add Comfort Tuner live preview"
```
