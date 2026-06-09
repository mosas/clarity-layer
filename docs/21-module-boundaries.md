# 21 — Module Boundaries

This document defines package responsibilities. Low-level coding agents must not move logic across these boundaries.

---

## `packages/core`

### Purpose

Pure contracts and pure functions.

### Allowed

- Type definitions
- Semantic document AST
- Profile schema
- Preset profiles
- CSS variable string generation
- Guardrails
- Contrast calculation
- Markdown serialization

### Forbidden

- DOM access
- React
- browser extension APIs
- network calls
- `window`
- `document`
- `localStorage`
- `chrome.*`
- AI API calls

### Reason

`core` must be testable in plain Node and importable by every other package.

---

## `packages/extractor`

### Purpose

Turn a live or parsed webpage into a `ReadingDocument`.

### Allowed

- DOM parsing
- `@mozilla/readability`
- metadata extraction
- HTML → `ReadingBlock[]`
- site extraction rules
- selection/deletion mode scaffolding

### Forbidden

- React rendering
- profile mutation
- AI calls
- storage writes
- CSS generation for reader UI

### Reason

Extraction should produce semantic content only. It does not decide how the user reads.

---

## `packages/ai-controller`

### Purpose

Natural language → `IntentName` → `ProfilePatch`.

### Allowed

- rule-based intent matching
- LLM fallback
- patch generation
- patch application as pure function
- feedback generation

### Forbidden

- DOM access
- CSS generation
- browser extension APIs
- direct storage writes
- React components
- article rendering

### Reason

The AI controller is a constrained translator, not an app runtime.

---

## `packages/audio`

### Purpose

Read-aloud support and eye-rest flow.

### Allowed

- Web Speech API wrapper
- TTS queue
- current block change events
- eye-rest timer

### Forbidden

- profile patch generation
- DOM rendering except optional current-block signaling
- storage persistence
- AI calls

---

## `packages/storage`

### Purpose

Local-first persistence.

### Allowed

- `chrome.storage.local`
- `localStorage` fallback
- in-memory fallback for tests
- store classes for profiles, site rules, positions, highlights

### Forbidden

- business logic
- AI calls
- rendering
- extraction

---

## `packages/reader-app`

### Purpose

Render a `ReadingDocument` using a `ReadingProfile`.

### Allowed

- React components
- Zustand state
- applying CSS variables
- user interaction
- local UI orchestration

### Forbidden

- redefining domain types
- direct `chrome.*` calls
- parsing the original page DOM
- LLM client implementation
- storage schema invention

### Reason

The reader is a UI shell. It composes package APIs but does not own core contracts.

---

## `packages/extension`

### Purpose

MV3 shell and browser boundary.

### Allowed

- manifest generation
- background service worker
- content script injection
- message passing
- tab creation

### Forbidden

- profile patch generation
- article rendering
- rule-based intent matching
- business logic beyond routing

---

## `packages/shared-ui`

### Purpose

Small UI primitives for chrome, popup, options, and control surfaces.

### Allowed

- Button
- Slider
- Toggle
- basic tokens

### Forbidden

- article-body typography
- reading profile logic
- AI logic
- storage logic

Article body visual style must come from `ReadingProfile`, not UI tokens.
