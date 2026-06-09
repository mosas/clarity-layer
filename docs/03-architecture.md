# 03 — Architecture

## 3.1 Layers

```
1. Extraction Layer            packages/extractor
2. Semantic Document Layer     packages/core/document
3. Profile Layer               packages/core/profile
4. Renderer Layer              packages/reader-app
5. AI Controller Layer         packages/ai-controller
6. Audio Layer                 packages/audio
7. Storage Layer               packages/storage
8. Extension Shell             packages/extension
```

Key rule: **`core` has no DOM, no extension APIs, no React.** All business
invariants (schema, presets, guardrails, AST serialization) live in `core`
and are unit-testable in plain Node.

## 3.2 Opening an article

```
User clicks toolbar button
  → MV3 background SW requests activeTab
  → injects content script
  → content script runs extractArticle(document)
  → returns ReadingDocument (AST + metadata)
  → background SW opens new tab with reader-app
  → reader-app loads active profile from @clarity/storage
  → profileToCssVariables(profile) → CSS vars
  → renders blocks, restores reading position
```

## 3.3 AI adjustment

```
User: "字再大一点，背景柔和一点"
  → AIChatBar dispatches to ai-controller
  → rule-based intent first; LLM if confidence is low
  → returns ProfilePatch { intent, patch, explanation }
  → validatePatch(patch, currentProfile)
       - numeric ranges
       - contrast ratio
       - line-width limits
  → applyPatch(profile, patch) → newProfile
  → storage.save(newProfile)
  → renderer re-applies CSS variables
  → feedback shown to user
```

## 3.4 Why these boundaries

- `core` is the contract. Any LLM, any UI, any extension shell talks to it.
- AI never touches CSS or DOM directly. It returns a typed patch.
- The reader app runs standalone (`apps/playground`), so we can iterate on
  reading UX without reloading an extension.
