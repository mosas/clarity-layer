# Patch Card: Phase 2.3 Optional — Natural Language Shortcuts

## Status

Optional.

Do not implement until Comfort Tuner works and has been tested.

## Goal

Add natural-language shortcuts that map to the same `ProfilePatch` flow as Comfort Tuner.

Natural language is a shortcut, not the primary UI.

## Files allowed

- `packages/ai-controller/src/intent/rule-based.ts`
- `packages/ai-controller/src/patch/generator.ts`
- `packages/reader-app/src/components/AIChatBar.tsx`
- `tests/ai/intent.spec.ts`

## Stable contracts

Do not change:

- `IntentName`
- `ProfilePatch`
- `ReadingProfile`
- `ComfortControlName`

## Requirements

Support shortcut phrases:

```text
字大一点 → increase_font_size
背景太刺眼 → reduce_glare
行距宽一点 → increase_line_height
眼睛累了 → low_fatigue_mode
晚上 → switch_to_evening
朗读 → enable_audio
```

But UI must still make Comfort Tuner the obvious primary path.

## Forbidden

- No LLM call required.
- No CSS generation in ai-controller.
- No DOM mutation in ai-controller.
- No replacing Comfort Tuner.

## Acceptance

```bash
pnpm test tests/ai/intent.spec.ts
pnpm --filter @clarity/reader-app build
```
