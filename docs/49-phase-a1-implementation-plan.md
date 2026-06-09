# 49 — Phase A1 Implementation Plan

## Phase name

Phase A1 — Personalized Reader + Comfort Tuner Foundation

## Phase goal

Create the first real user-facing loop for Clarity Layer:

```text
open article
→ read in a clean reader surface
→ switch named profiles
→ tune comfort live
→ save personal profile
→ return later and continue reading
```

This phase is not about Phase A3 specialized visual impairment support yet.

This phase creates the stable visual reader foundation that Phase A2 and Phase A3 depend on.

---

## User target

Phase A1 targets normal-vision long-form readers and early adopters who want:

- cleaner articles;
- less visual clutter;
- consistent typography;
- a few understandable profile presets;
- live comfort adjustment without technical terms.

The product should first feel useful to ordinary readers before deeper ability-specific profiles are introduced.

---

## Product promise

```text
Make any long-form article easier and more pleasant to read.
```

Phase A1 should not yet claim:

- low vision support;
- color blindness support;
- screen reader replacement;
- task automation;
- medical comfort benefits.

---

## Primary experience

### Required happy path

```text
1. User opens playground or reader app.
2. A sample ReadingDocument renders cleanly.
3. User switches from Day Comfort to Evening Soft Dark.
4. Article changes immediately.
5. User opens Comfort Tuner.
6. User adjusts text size, line spacing, background softness, and line width.
7. Article updates live.
8. User saves profile as "My Reading Profile".
9. User reloads app.
10. Saved profile and reading position are restored.
```

---

## Scope

### In scope

- stable built-in profile presets;
- clean rendering of `ReadingDocument`;
- profile-driven CSS variables;
- working ProfileSwitcher;
- Comfort Tuner basic controls;
- live preview;
- save/reset/undo controls;
- local profile persistence;
- reading position persistence;
- basic accessibility of tuner itself.

### Out of scope

- cloud AI;
- LLM calls;
- semantic page briefing;
- screen-reader-specific Semantic Access Mode beyond existing placeholder work;
- Phase A3 specialized profile shipping;
- form assistance;
- browser extension end-to-end extraction;
- account system or sync.

---

## Architecture rules

### 1. No hardcoded visual values in reader components

Reader components should not hardcode profile-specific font sizes, colors, line heights, or widths.

Use:

```text
ReadingProfile
→ profileToCssVariables
→ CSS variables
→ reader styles
```

### 2. Comfort Tuner must use ProfilePatch

Do not create a parallel settings model.

Correct flow:

```text
ComfortControl
→ buildPatchFromComfortControl
→ validatePatch
→ applyPatch
→ previewProfile
→ CSS variables update
```

### 3. Tuner itself must be accessible

Comfort Tuner is part of the product, not a developer settings panel.

It must have:

- visible text labels;
- keyboard reachable controls;
- sliders plus `-` and `+` buttons;
- minimum target size of 44px;
- no color-only state;
- reset and undo visible;
- stable live preview without scroll jumps.

### 4. No LLM dependency

Phase A1 must work fully offline and without model access.

---

## Implementation sequence

```text
00-profile-system-baseline
01-reader-surface-clean-rendering
02-profile-switcher-real
03-comfort-tuner-live-preview
04-save-restore-custom-profile
05-a1-green-acceptance
```

Each patch card should be a separate commit.

---

## Acceptance commands

At the end of Phase A1:

```bash
pnpm test
pnpm --filter @clarity/core build
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/playground build
```

If the extension package exists and still participates in the repo build baseline:

```bash
pnpm --filter @clarity/extension build
```

---

## Manual acceptance checklist

- Sample article renders.
- Heading, paragraph, quote, list, image, code, and divider blocks render cleanly.
- ProfileSwitcher changes reader appearance.
- Comfort Tuner opens without leaving the article.
- Text size adjustment updates live.
- Line spacing adjustment updates live.
- Background softness adjustment updates live.
- Line width adjustment updates live.
- Reset returns to preset default.
- Undo restores previous adjustment.
- Save stores custom profile locally.
- Reload restores saved profile.
- Reading position is restored.
- Keyboard-only use works for tuner controls.
- State is not color-only.

---

## Phase A1 completion definition

Phase A1 is complete when a non-technical user can say:

```text
I can open an article, make it comfortable, save my reading style, and continue reading later.
```

This is the product foundation before Phase A2 and Phase A3.
