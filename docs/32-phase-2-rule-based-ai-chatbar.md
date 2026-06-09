# 32 — Phase 2 Rule-Based AIChatBar

Phase 2 delivers the first product "magic": natural language changes the reading profile.

## Goal

User input in `AIChatBar` should produce a validated `ProfilePatch` and update the reader visually.

## P0 supported phrases

```text
字大一点      → increase_font_size
字小一点      → decrease_font_size
背景太刺眼    → reduce_glare
行距宽一点    → increase_line_height
眼睛累了      → low_fatigue_mode
晚上          → switch_to_evening
朗读          → enable_audio
大字模式      → large_print_mode
```

English equivalents should also work:

```text
bigger font
smaller font
too bright
more line spacing
my eyes are tired
night mode
read aloud
large print
```

## Required flow

```ts
const patch = await generatePatch(userText, currentProfile)
const validated = validatePatch(patch, currentProfile)
const next = applyPatch(currentProfile, validated.adjustedPatch)
const message = feedbackFromDiff(currentProfile, next)
```

## Non-goals

- LLM calls
- article Q&A
- summarization
- user profile learning

## Acceptance

```bash
pnpm test tests/ai/intent.spec.ts
pnpm test tests/ai/guardrails.spec.ts
pnpm test tests/contracts/public-api.spec.ts
pnpm --filter @clarity/reader-app build
```

Manual:

1. Open playground.
2. Type `字大一点`.
3. Confirm font increases.
4. Type `背景太刺眼`.
5. Confirm warm paper background.
6. Type `晚上`.
7. Confirm dark profile colors.
