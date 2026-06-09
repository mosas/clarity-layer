# 20 — Glossary

This glossary exists for both humans and coding agents. Use these terms exactly.

---

## North-star terms

### Information Equality / 信息平权

The project vision: abled and disabled users must have equal power to receive, process, and use information — equal in efficiency, quality, and interaction.

Do not reduce this to "accessibility" or "reader mode".

### Efficiency equality / 效率平权

A disabled user should not spend 3× or 10× the time an abled user spends completing the same information task.

### Quality equality / 质量平权

A disabled user must not receive a stripped-down, simplified, or "good enough" version of information.

### Interaction equality / 互动平权

A disabled user must be able to respond, participate, and create — not only consume.

---

## Core domain terms

### `ReadingDocument`

The semantic representation of an extracted article.

Do not call it:

```ts
ArticleDoc
PageDoc
ParsedArticle
ReaderDocument
DocumentModel
```

### `ReadingBlock`

A block inside a `ReadingDocument`.

Examples:

- heading
- paragraph
- quote
- list
- image
- code
- table
- divider

Do not call it:

```ts
Node
Segment
Chunk
ParagraphNode
SemanticNode
```

### `InlineNode`

Inline content inside a paragraph/list/table cell: text, strong, em, code, link.

### `ReadingProfile`

The user's rendering and accessibility state.

It includes typography, layout, colors, accessibility, audio, and behavior.

Do not call it:

```ts
Theme
UserProfile
StyleConfig
ReaderSettings
DisplayOptions
```

### `ProfilePatch`

The only object AI may return.

It is a typed partial update to `ReadingProfile`.

Do not call it:

```ts
StylePatch
ThemePatch
AIResult
ConfigDelta
```

### `IntentName`

A stable string enum produced by natural-language intent detection.

Examples:

```ts
increase_font_size
reduce_glare
low_fatigue_mode
enable_audio
```

Do not invent new intent strings during implementation.

### Semantic Block AST

The internal document model made of `ReadingBlock[]`.

Raw HTML must not pass beyond the extractor boundary except as explicitly marked transitional data.

### AI Profile Controller

The module that maps natural language to `ProfilePatch`.

It is not a chatbot.
It does not summarize articles.
It does not answer content questions in the MVP.
It never writes CSS or mutates the DOM.

---

## Product terms

### Profile-first

Users select or describe a state: "evening", "large print", "my eyes are tired".

They do not adjust CSS primitives directly.

### User-owned layer

Clarity Layer belongs to the user, not to the website.

The user's preferences and abilities travel across sites.

### Site-side widget

A website-installed accessibility overlay. This is not our model.

### New-tab reader

The MVP rendering mode: the original page is extracted, then a clean reader app opens in a new tab.

The content script extracts. The reader app renders. The original page is not mutated.
