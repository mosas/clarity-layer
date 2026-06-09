# 24 — Patch Card Template

Use this template for all coding-agent tasks.

---

```markdown
# Patch Card: <Phase> — <Task Name>

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/20-glossary.md
- docs/21-module-boundaries.md
- docs/22-api-registry.md

## Goal

<One sentence describing the user-visible or contract-level outcome.>

## Files allowed

You may modify only:

- path/to/file-1.ts
- path/to/file-2.ts
- tests/path/to/spec.ts

Do not touch any other file.

## Stable contracts

Do not change:

- ReadingDocument
- ReadingProfile
- ProfilePatch
- IntentName
- public exports listed in docs/22-api-registry.md

## Requirements

- Requirement 1
- Requirement 2
- Requirement 3

## Forbidden

- No new exported functions
- No new public type names
- No DOM access in core
- No CSS generation in ai-controller
- No storage writes in ai-controller
- No chrome APIs in reader-app

## Acceptance

Run:

```bash
pnpm test <specific-test-file>
pnpm test tests/contracts/public-api.spec.ts
```

Manual check:

- <manual acceptance step>
```

---

## Example

```markdown
# Patch Card: Phase 1.2 — Detect intent rules

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/20-glossary.md
- docs/22-api-registry.md

## Goal

Implement deterministic rule-based intent detection for common Chinese and English reading-adjustment phrases.

## Files allowed

You may modify only:

- packages/ai-controller/src/intent/rule-based.ts
- tests/ai/intent.spec.ts

## Stable contracts

Do not change:

- IntentName
- ProfilePatch
- ReadingProfile
- public exports from @clarity/ai-controller

## Requirements

- "字大一点" → increase_font_size
- "背景太刺眼" → reduce_glare
- "我眼睛累了" → low_fatigue_mode
- "read aloud" → enable_audio
- "night mode" → switch_to_evening

## Forbidden

- No LLM calls
- No DOM
- No CSS
- No storage
- No new exported functions

## Acceptance

Run:

```bash
pnpm test tests/ai/intent.spec.ts
pnpm test tests/contracts/public-api.spec.ts
```
```
