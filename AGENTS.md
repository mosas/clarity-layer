# AGENTS.md — Clarity Layer Coding Agent Instructions

This repository is built for **Information Equality / 信息平权**:
abled and disabled users must have equal power to receive, process, and use information — equal in **efficiency**, **quality**, and **interaction**.

The first product wedge is low-fatigue long-form reading. Do **not** redefine the project as a reader mode, accessibility widget, or AI summarizer.

---

## 1. Read first

Before making any code change, read these files:

1. `docs/00-information-equality.md`
2. `CONTRACTS.md`
3. `docs/20-glossary.md`
4. `docs/21-module-boundaries.md`
5. `docs/22-api-registry.md`
6. The package-level README if one exists in the package you are editing

If the requested task conflicts with these documents, stop and explain the conflict.

---

## 2. Naming authority

Coding agents **do not have naming authority**.

Do not invent:

- package names
- file names
- exported function names
- type names
- intent strings
- profile field names
- message type names
- storage key prefixes

If a new name is required:

1. Add it to `docs/22-api-registry.md`
2. Add or update a contract test
3. Explain why no existing name can be reused

Small implementation-local variable names are fine. Public names are not.

---

## 3. Architectural boundaries

### `packages/core`

Allowed:

- type definitions
- pure functions
- semantic document AST
- reading profile schema and presets
- guardrails
- markdown serialization

Forbidden:

- DOM access
- React
- `chrome.*`
- `fetch`
- `localStorage`
- `window`
- AI API calls

### `packages/extractor`

Allowed:

- DOM parsing
- Readability adapter
- HTML → `ReadingBlock[]`
- site extraction rules

Forbidden:

- React
- profile mutation
- AI calls
- storage side effects

### `packages/ai-controller`

Allowed:

- natural language → `IntentName`
- `IntentName` → `ProfilePatch`
- LLM fallback
- feedback sentence generation

Forbidden:

- CSS generation
- DOM mutation
- profile persistence
- storage writes
- article rendering

### `packages/reader-app`

Allowed:

- React rendering
- Zustand state
- CSS variable application
- user interaction

Forbidden:

- redefining `ReadingProfile`
- redefining `ReadingBlock`
- directly calling `chrome.*`
- parsing original page DOM

### `packages/extension`

Allowed:

- MV3 manifest
- content script injection
- message passing
- tab creation

Forbidden:

- business logic
- profile patch generation
- article rendering

---

## 4. AI rule

AI never writes CSS.
AI never mutates the DOM.
AI never persists profile changes directly.
AI only returns `ProfilePatch`.

The correct flow is:

```ts
const intent = detectIntent(userText)
const patch = buildPatchFromIntent(intent)
const validation = validatePatch(patch, profile)
const next = applyPatch(profile, validation.adjustedPatch)
const message = feedbackFromDiff(profile, next)
```

---

## 5. Development style

- TypeScript strict.
- ESM imports.
- Prefer pure functions.
- Keep functions small.
- Touch the fewest files possible.
- Do not perform large rewrites unless explicitly requested.
- Add or update tests for changed behavior.
- Public APIs must remain stable unless the task explicitly says to change them.

---

## 6. Before finishing

For code changes, run or ask the user to run:

```bash
pnpm test
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/extension build
```

If the task only edits docs, run:

```bash
git diff --check
```
