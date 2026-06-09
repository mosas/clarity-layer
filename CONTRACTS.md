# CONTRACTS.md — Stable Interfaces for Clarity Layer

This file defines the stable contracts for Clarity Layer.
Low-level coding agents must not change these contracts unless explicitly asked.

The purpose is to prevent architecture drift: different files inventing different names for the same concept.

---

## 1. Stable type names

These type names are stable and must not be renamed:

```ts
ReadingDocument
ReadingDocumentMeta
ReadingBlock
InlineNode
BlockId
ReadingProfile
ProfilePatch
IntentName
ValidationResult
SiteRule
ReadingPosition
Highlight
```

Do not replace them with near-synonyms such as:

```ts
ArticleDoc
ParsedArticle
PageDocument
ReaderDocument
BlockNode
SemanticNode
Theme
StyleConfig
UserProfile
StylePatch
ThemePatch
AIResult
```

---

## 2. Stable public APIs

### `@clarity/core/document`

```ts
export type ReadingDocument
export type ReadingDocumentMeta
export type ReadingBlock
export type InlineNode
export type BlockId
export function generateBlockId(seed: string): BlockId
export function blocksToMarkdown(blocks: ReadingBlock[]): string
```

### `@clarity/core/profile`

```ts
export type ReadingProfile
export type ProfilePatch
export type DeepPartial<T>
export const PRESET_PROFILES: Record<string, ReadingProfile>
export const DEFAULT_PROFILE_ID: string
export function profileToCssVariables(profile: ReadingProfile, selector?: string): string
export function resolveLineWidth(lang: string, profile: ReadingProfile): string
```

### `@clarity/core/guardrails`

```ts
export const PROFILE_LIMITS
export function relativeLuminance(hex: string): number
export function contrastRatio(fg: string, bg: string): number
export function meetsContrast(fg: string, bg: string, min?: number): boolean
export function validatePatch(
  patch: ProfilePatch,
  currentProfile: ReadingProfile
): ValidationResult
```

### `@clarity/extractor`

```ts
export function extractArticle(doc: Document, sourceUrl: string): ReadingDocument
export function htmlToBlocks(html: string): ReadingBlock[]
export function extractMetadata(doc: Document, sourceUrl: string): ReadingDocumentMeta
export function cleanForExtraction(doc: Document): Document
```

### `@clarity/ai-controller`

```ts
export function detectIntent(text: string): IntentName | null
export function buildPatchFromIntent(intent: IntentName): ProfilePatch
export function generatePatch(
  text: string,
  currentProfile: ReadingProfile,
  llm?: LLMClient
): Promise<ProfilePatch>
export function applyPatch(
  profile: ReadingProfile,
  patch: ProfilePatch
): ReadingProfile
export function feedbackFromDiff(
  before: ReadingProfile,
  after: ReadingProfile
): string
```

### `@clarity/audio`

```ts
export class WebSpeechDriver
export class TTSQueue
export class HighlightSync
export class EyeRestTimer
```

Stable `TTSQueue` methods:

```ts
play(): void
pause(): void
resume?(): void
skip(): void
jumpTo(blockId: string): void
on(event: 'blockChange' | 'finish', cb: Function): void
```

### `@clarity/storage`

```ts
export function createStorage(namespace?: string): StorageDriver
export class ProfilesStore
export class SiteRulesStore
export class ReadingPositionStore
export class HighlightsStore
```

Stable `ProfilesStore` methods:

```ts
list(): Promise<ReadingProfile[]>
save(profile: ReadingProfile): Promise<void>
remove(id: string): Promise<void>
getActive(): Promise<ReadingProfile>
setActive(id: string): Promise<void>
```

---

## 3. Stable profile IDs

The following preset IDs are stable:

```ts
day-comfort
evening-soft-dark
middle-age-large-print
low-fatigue-audio-assisted
```

Do not rename them. They may appear in storage, URLs, tests, docs, and UI.

---

## 4. Stable intent names

The following intent strings are stable:

```ts
increase_font_size
decrease_font_size
increase_line_height
decrease_line_height
narrow_content_width
widen_content_width
reduce_glare
increase_contrast
switch_to_evening
switch_to_day
enable_audio
disable_audio
low_fatigue_mode
large_print_mode
noop
```

Do not introduce alternatives such as:

```ts
make_text_bigger
bigger_text
soft_background
dark_mode
start_tts
```

If a new intent is required, update:

1. `CONTRACTS.md`
2. `docs/22-api-registry.md`
3. `tests/contracts/public-api.spec.ts`
4. `tests/ai/intent.spec.ts`

---

## 5. Stable storage key prefixes

Storage keys must use the `clarity:` namespace.

Examples:

```ts
clarity:profiles
clarity:profile.active
clarity:site-rules
clarity:reading-position
clarity:highlights
```

Do not invent package-specific prefixes unless explicitly approved.
