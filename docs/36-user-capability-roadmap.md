# 36 — User Capability Roadmap

## Purpose

This roadmap reorganizes Clarity Layer after Phase 0 around **separate user capability tracks**.

The earlier roadmap moved from visual personalization toward non-visual access in a single sequence. That is not precise enough.

Blind and screen-reader users are not simply "more advanced" versions of visual users. They use a different information channel and need a different interaction model.

---

## Core roadmap correction

Clarity Layer now has three product tracks:

```text
Track A — Visual Comfort Track
  For users who can see the page but need better presentation.

Track B — Non-Visual Access Track
  For blind and screen-reader users who need semantic page understanding and non-visual navigation.

Track C — Information Equality Agent Track
  For cross-disability task completion, memory, and creation support.
```

The tracks share infrastructure, but they should not share the same primary interface.

---

## Product principle

```text
Do not treat non-visual users as visual users with audio added.
不要把非视觉用户当成“加了朗读的视觉用户”。
```

This is a roadmap-level principle.

---

## Track A — Visual Comfort Track

### Target users

Users who can see the content but need visual presentation adapted to their body state.

Includes:

- normal long-form readers;
- aging vision users;
- presbyopia users;
- astigmatism / myopia users;
- screen fatigue users;
- low vision users with partial visual access;
- color vision deficiency users;
- glare-sensitive users;
- users with visual field tracking difficulty.

### Primary interface

```text
Comfort Tuner / 舒适调节
```

The primary interaction is:

```text
Choose profile
→ adjust simple controls
→ live preview
→ save as my reading profile
```

Users should not need to type or speak commands like:

```text
字大一点
背景太刺眼
行距宽一点
眼睛累了
晚上
开始朗读
```

Those are optional shortcuts, not the main path.

### Track A phases

```text
Phase A1 — Personalized Reader Profiles
Phase A2 — Aging / Fatigue / Presbyopia Profiles
Phase A3 — Specialized Visual Profiles
```

---

## Phase A1 — Personalized Reader Profiles

### Product promise

A cleaner, more beautiful, more consistent way to read long-form web content.

### MVP capabilities

- Extract article-like pages.
- Render as `ReadingDocument`.
- Apply profile-driven CSS variables.
- Switch named profiles.
- Open Comfort Tuner without leaving article.
- Adjust text size, line spacing, background softness, and line width through live controls.
- Show heading outline.
- Save and restore reading position locally.

### Validation gate

At least 5 out of 8 normal long-form readers prefer the Clarity-rendered article over the original page.

---

## Phase A2 — Aging / Fatigue / Presbyopia Profiles

### Product promise

Your eyes change. The web should adapt.

### MVP capabilities

- `Middle-Age Large Print` profile.
- `Low Fatigue Audio-Assisted` profile.
- larger font size and heavier font weight.
- increased line height and paragraph spacing.
- shorter line width.
- warm paper and soft dark backgrounds.
- current paragraph highlight.
- TTS paragraph queue.
- eye-rest overlay.
- Comfort Tuner controls for text clarity, audio assist, and eye rest.

### Validation gate

At least 5 aging/fatigue users report meaningful comfort improvement through Comfort Tuner live adjustment.

The engineering sequence is `docs/50-phase-a2-implementation-plan.md`. The automated, manual, and session protocol is `docs/51-phase-a2-test-plan.md`. The gate passes when at least 5 of 8 completed sessions meet that protocol.

---

## Phase A3 — Specialized Visual Profiles

### Product promise

Not one accessibility toggle, but multiple precise visual profiles.

### MVP capabilities

- `High Contrast Low Vision`
- `Zoom / Reflow Friendly`
- `Color Vision Safe`
- `Glare Sensitive`
- `Narrow Focus`

### Validation gate

Validate at least two specialized visual profiles with target users before shipping them as stable presets.

---

## Track B — Non-Visual Access Track

### Target users

Blind users and screen-reader users who primarily access information non-visually.

### Primary interface

```text
Semantic Access Mode / 语义访问模式
```

This is a separate mode, not a Comfort Tuner sub-panel.

### Entry concept

Reader page should expose a clear entry:

```text
[舒适调节] [语义访问]
```

or:

```text
[Adjust Reading] [Semantic Access]
```

The Semantic Access entry must also be available by keyboard shortcut.

### Track B phases

```text
Phase B1 — Semantic Access Entry
Phase B2 — Page Briefing + Non-Visual Outline
Phase B3 — Structure-Aware Reading Commands
Phase B4 — Object Description: image / table / code
Phase B5 — Form Briefing
Phase B6 — Confirmation-first Task Assistance
```

---

## Phase B1 — Semantic Access Entry

### Product promise

Enter a non-visual interaction surface without hunting through visual settings.

### MVP capabilities

- visible button for sighted assistants and low-vision users;
- accessible name and description;
- keyboard shortcut;
- initial help prompt;
- no dependency on Comfort Tuner.

### Validation gate

A screen-reader user can enter Semantic Access Mode within 30 seconds of opening the reader.

---

## Phase B2 — Page Briefing + Non-Visual Outline

### Product promise

Understand the page first, then read it.

### MVP capabilities

- page briefing;
- non-visual outline;
- estimated reading time;
- available commands;
- current section reporting.

### Validation gate

At least 3 screen-reader users confirm that page briefing and outline reduce exploration effort.

---

## Phase B3 — Structure-Aware Reading Commands

### Product promise

Read and navigate main content without traversing DOM noise.

### MVP commands

```text
briefing
outline
start reading
next paragraph
previous paragraph
repeat
where am I
jump to section
stop
```

---

## Phase B4 — Object Description

### Product promise

Do not say only "image" or "table".

### MVP capabilities

- basic image description from alt/caption/context;
- table shape and header description;
- code block language/line count description;
- honest uncertainty.

---

## Phase B5 — Form Briefing

### Product promise

Before filling a form, understand what it asks for.

### MVP capabilities

- list required fields;
- announce missing labels;
- announce errors;
- identify submit action;
- classify risk level conservatively.

---

## Phase B6 — Confirmation-first Task Assistance

### Product promise

Complete low-risk tasks with control and confidence.

### MVP capabilities

- task detection;
- field briefing;
- conversational filling;
- read-back confirmation;
- low-risk submission only;
- no CAPTCHA solving;
- no hidden action.

---

## Track C — Information Equality Agent Track

### Target users

Cross-disability users who need persistent, user-owned information access across reading, understanding, interaction, and creation.

### Long-term capabilities

- personal ability profile;
- cross-site preferences;
- semantic memory of user interaction patterns;
- multi-modal input/output;
- assistive task agents;
- creation support;
- organization and policy integrations.

### Validation gate

Only after Track A and Track B show repeatable user value.

---

## Technical module mapping

```text
packages/core
  shared contracts: ReadingDocument, ReadingProfile, ProfilePatch, future semantic models

packages/reader-app
  Track A: visual reader + Comfort Tuner
  Track B: Semantic Access entry + non-visual command surface

packages/extractor
  Track A: article extraction
  Track B: semantic blocks and page briefing inputs
  Track C: future task/page semantic models

packages/audio
  Track A: fatigue listening
  Track B: non-visual output channel

packages/ai-controller
  optional before Track B advanced phases
  not required for Track A1–A3
  later supports semantic understanding and task assistance

packages/storage
  profiles, reading position, ability preferences, task logs

packages/extension
  browser boundary for extraction and later task assistance
```

---

## Immediate next steps

1. Continue Track A implementation with Comfort Tuner:

```text
patch-cards/phase-1-user-normal-reader/03-comfort-tuner-live-preview.md
```

2. Prepare Track B concept without coding full agent behavior:

```text
patch-cards/phase-b-non-visual-access/00-semantic-access-entry.md
```
