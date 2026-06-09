# 38 — Non-Visual Reading Roadmap

## Purpose

This document defines the independent Non-Visual Access Track.

This track is for blind users and screen-reader users who need faster semantic understanding of web pages.

It is not a continuation of visual profile tuning.
It is not a sub-feature of Comfort Tuner.
It is not "TTS plus larger buttons".

It is a separate interaction model:

```text
Semantic Access Mode / 语义访问模式
```

---

## Core principle

```text
Do not treat non-visual users as visual users with audio added.
```

Phase 1–3 visual users tune presentation.
Non-visual users need page meaning, structure, navigation, state, and confirmation.

---

## What problem this solves

A traditional screen reader exposes interface elements, but users still often need to answer:

```text
What is this page?
Where is the main content?
What can I do here?
What changed?
What is the next useful action?
What fields are required?
What will happen if I submit?
```

Semantic Access Mode should answer these questions directly.

---

## Entry model

The reader should expose two clearly different entries:

```text
Comfort Tuner / 舒适调节
Semantic Access / 语义访问
```

### Comfort Tuner

For visual presentation adjustment.

### Semantic Access

For non-visual understanding and navigation.

These two modes should not be merged.

---

## First experience

When the user enters Semantic Access Mode, do not show visual settings first.

Instead, provide a page briefing:

```text
This is an article page.
Title: Visual Fatigue and Long-Form Reading.
The main article has five sections and takes about six minutes to read.
Navigation, ads, and related links have been skipped.
You can use: read outline, start reading, jump to section, repeat, where am I.
```

---

## Core objects

### `SemanticAccessSession`

A session for non-visual page access.

```ts
interface SemanticAccessSession {
  id: string
  documentId: string
  mode: 'reading' | 'outline' | 'object-description' | 'form-briefing' | 'task-assist'
  cursor: SemanticCursor
  availableCommands: ReadingCommand[]
}
```

### `SemanticCursor`

Tracks the user's non-visual position.

```ts
interface SemanticCursor {
  blockId?: string
  sectionId?: string
  regionId?: string
  lastCommand?: string
}
```

### `PageBriefing`

```ts
interface PageBriefing {
  pageType: 'article' | 'form' | 'search-results' | 'product' | 'dashboard' | 'unknown'
  title: string
  primaryPurpose: string
  mainRegions: string[]
  estimatedReadingTime?: number
  availableActions: string[]
  warnings: string[]
}
```

### `NonVisualOutline`

```ts
interface NonVisualOutlineItem {
  id: string
  label: string
  level: number
  kind: 'heading' | 'section' | 'form' | 'table' | 'image' | 'action'
  summary?: string
}
```

### `ReadingCommand`

```text
briefing
outline
start reading
next paragraph
previous paragraph
repeat
where am I
jump to section
describe image
describe table
stop
help
```

---

## Phase B1 — Semantic Access Entry

### Goal

Allow users to enter Semantic Access Mode directly.

### Requirements

- visible button with text label;
- accessible name and description;
- keyboard shortcut;
- screen-reader discoverable;
- help command;
- no dependency on Comfort Tuner.

---

## Phase B2 — Page Briefing

### Goal

Provide a short orientation.

### Requirements

- page type;
- title;
- main content availability;
- estimated length;
- number of sections;
- warnings if extraction is incomplete;
- available commands.

---

## Phase B3 — Non-Visual Outline

### Goal

Provide a semantic outline usable by audio and keyboard.

### Requirements

- headings in order;
- level information;
- jump by number;
- current section report;
- no visual-only dependency.

---

## Phase B4 — Structure-Aware Reading

### Goal

Read main content in meaningful order.

### Behavior

- read title first;
- read section heading before section body;
- skip ads, navigation, comments, related links;
- support pause/repeat/next/previous;
- maintain `SemanticCursor`.

---

## Phase B5 — Object Description

### Goal

Avoid meaningless object announcements.

Initial behavior:

```text
Image: uses alt text if available, otherwise caption and nearby context.
Table: announces rows, columns, headers, and summary if available.
Code: announces language and line count.
```

### Honesty rule

If uncertain, say so.

---

## Phase B6 — Form Briefing and Task Assistance

### Goal

Help the user understand and complete low-risk tasks.

### Behavior

- announce required fields;
- announce missing labels;
- explain validation errors;
- read back all values before submit;
- require explicit confirmation;
- do not submit high-risk tasks automatically.

---

## Safety rules

- Do not bypass CAPTCHA.
- Do not claim unavailable actions.
- Do not summarize away important legal/medical/financial text.
- Do not silently submit forms.
- Do not store sensitive data by default.
- Always provide cancel and repeat commands.

---

## Relationship to Comfort Tuner

Comfort Tuner must be accessible, but it is not the primary interface for this track.

Semantic Access Mode is independent.

The relationship is:

```text
Comfort Tuner = visual comfort control
Semantic Access = non-visual page understanding and navigation
```

---

## Validation gate

Before calling this track successful:

- a screen-reader user can enter Semantic Access Mode quickly;
- page briefing is understandable;
- outline navigation works;
- where-am-I command is useful;
- users report lower exploration effort than raw page traversal.
