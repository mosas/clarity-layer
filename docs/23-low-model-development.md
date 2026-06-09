# 23 — Low-Model Development Guide

This project is designed so that inexpensive or low-context coding models can still contribute safely.

The strategy is simple:

> Strong models design the rails. Weak models lay the bricks.

---

## 1. Why low-model governance matters

Low-level coding agents are good at:

- filling in small pure functions
- fixing local TypeScript errors
- adding regex cases
- writing small tests
- adjusting CSS
- implementing a component from existing props

They are bad at:

- naming systems
- inventing architecture
- maintaining cross-package boundaries
- deciding whether a feature belongs in the product
- seeing long-term schema consequences

So we remove their naming and architecture freedom.

---

## 2. Standard task shape

Every low-model task should be a **Patch Card**.

A good patch card includes:

1. Read-first files
2. Goal
3. Files allowed
4. Stable contracts
5. Requirements
6. Forbidden changes
7. Acceptance criteria

If a task cannot be expressed this way, it is too large.

---

## 3. File limit rule

Default file limit:

- documentation task: up to 4 files
- pure function task: up to 3 files
- UI component task: up to 4 files
- integration task: up to 5 files

If a task needs more files, split it.

---

## 4. Prefer pure functions

Low-model tasks should prefer:

```ts
input → pure function → output
```

Avoid asking a low-level model to do:

```ts
read state → call API → mutate DOM → write storage → update CSS
```

Instead split that into:

1. detect intent
2. build patch
3. validate patch
4. apply patch
5. update UI
6. persist profile

---

## 5. No new public names

Coding agents must not introduce new public names unless the task explicitly says so.

Wrong:

```ts
export function makeTextBigger() {}
export type StylePatch = {}
```

Right:

```ts
export function buildPatchFromIntent(intent: IntentName): ProfilePatch {}
```

---

## 6. Rule-based first

For MVP, prefer deterministic rules over LLM calls.

Examples:

```text
"字大一点"      → increase_font_size
"背景太刺眼"    → reduce_glare
"我眼睛累了"    → low_fatigue_mode
"朗读"          → enable_audio
"晚上"          → switch_to_evening
```

LLM fallback is P1. Rule-based behavior is P0.

---

## 7. Model usage tiers

### Low-cost model

Use for:

- single-file function implementation
- regex expansion
- TS type fixes
- small tests
- CSS tweaks

### Strong model

Use for:

- schema changes
- architecture review
- cross-package integration
- product positioning
- hard bug root-cause analysis

---

## 8. Review checklist

Before merging any low-model contribution:

- Did it use existing names?
- Did it stay within allowed files?
- Did it avoid boundary violations?
- Did it update or pass contract tests?
- Did it keep AI constrained to `ProfilePatch`?
- Did it avoid direct CSS / DOM mutation from AI?
- Did it support at least one equality dimension?
