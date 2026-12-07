# 22 — API Registry

This registry defines the stable public API for each package. Coding agents must not add, remove, or rename public APIs unless explicitly instructed.

---

## `@clarity/core/document`

```ts
export type BlockId
export type InlineNode
export type ReadingBlock
export type ReadingDocumentMeta
export type ReadingDocument

export function generateBlockId(seed: string): BlockId
export function blocksToMarkdown(blocks: ReadingBlock[]): string
```

---

## `@clarity/core/profile`

```ts
export type DeepPartial<T>
export type ProfileLanguage
export type ProfileTypography
export type ProfileLayout
export type ProfileColors
export type ProfileAccessibility
export type ProfileAudio
export type ProfileBehavior
export type ReadingProfile
export type ProfilePatch

export const PRESET_PROFILES: Record<string, ReadingProfile>
export const DEFAULT_PROFILE_ID: string

export function getPreset(id: string): ReadingProfile
export function profileToCssVariables(profile: ReadingProfile, selector?: string): string
export function resolveLineWidth(lang: string, profile: ReadingProfile): string

export type ComfortControlName =
  | 'text_size'
  | 'line_spacing'
  | 'background_softness'
  | 'line_width'
  | 'text_clarity'
  | 'audio_assist'
  | 'eye_rest'
export interface ComfortControlRange
export const COMFORT_CONTROL_RANGES: Record<ComfortControlName, ComfortControlRange>
export function readComfortControl(control: ComfortControlName, profile: ReadingProfile): number
export function buildPatchFromComfortControl(
  control: ComfortControlName,
  value: number | boolean,
  currentProfile: ReadingProfile
): ProfilePatch
```

---

## `@clarity/core/guardrails`

```ts
export const PROFILE_LIMITS

export function relativeLuminance(hex: string): number
export function contrastRatio(fg: string, bg: string): number
export function meetsContrast(fg: string, bg: string, min?: number): boolean

export interface ValidationResult
export function validatePatch(
  patch: ProfilePatch,
  current: ReadingProfile
): ValidationResult
```

---

## `@clarity/extractor`

```ts
export function extractArticle(doc: Document, sourceUrl: string): ReadingDocument
export function cleanForExtraction(doc: Document): Document
export function extractMetadata(doc: Document, sourceUrl: string): ReadingDocumentMeta
export function htmlToBlocks(html: string): ReadingBlock[]

export class SelectionMode
export class DeletionMode

export interface SiteRule
export class SiteRulesStore
export function resolveRule(url: string, store: SiteRulesStore): SiteRule | undefined
```

---

## `@clarity/ai-controller`

```ts
export type IntentName
export const INTENT_RULES
export function detectIntent(text: string): IntentName | null
export function buildPatchFromIntent(intent: IntentName): ProfilePatch

export interface LLMConfig
export interface LLMClient
export function createLLMClient(config: LLMConfig): LLMClient
export const SYSTEM_PROMPT: string

export function generatePatch(
  text: string,
  current: ReadingProfile,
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

---

## `@clarity/audio`

```ts
export interface SpeakOptions
export class WebSpeechDriver
export class TTSQueue
export class HighlightSync
export class EyeRestTimer
```

---

## `@clarity/storage`

```ts
export interface StorageDriver
export function createStorage(namespace?: string): StorageDriver

export class ProfilesStore
export class SiteRulesStore
export class ReadingPositionStore
export class HighlightsStore

export const MY_READING_PROFILE_ID: string
export const MY_READING_PROFILE_NAME: string
export interface ProfileStorage
export function createProfileStorage(store?: ProfilesStore): ProfileStorage
export function saveMyReadingProfile(profile: ReadingProfile): Promise<ReadingProfile>
export function loadSavedReadingProfile(): Promise<ReadingProfile | null>
export function setActiveReadingProfile(id: string): Promise<void>
export function resetSavedReadingProfile(presetId?: string): Promise<void>

export interface SiteRule
export interface ReadingPosition
export interface Highlight
```

---

## `@clarity/reader-app`

Reader app public API is intentionally minimal. It is primarily an application package, not a reusable library.

Stable component names:

```ts
App
ReaderView
Block
Outline
AudioControls
EyeRestOverlay
ProfileSwitcher
AIChatBar
```

Stable stores:

```ts
useDocumentStore
useProfileStore
useAudioStore
```

---

## `@clarity/extension`

Stable entry points:

```ts
buildManifest
handleMessage
runExtract
openReaderForTab
isRestrictedUrl
isEmptyDocument
```

Message types must stay aligned with `packages/extension/src/background/messaging.ts`:

```ts
type ClarityMessage =
  | { type: 'RUN_EXTRACT' }
  | { type: 'EXTRACT_RESULT'; doc: ReadingDocument }
  | { type: 'EXTRACT_FAILED'; error: ExtractError }
  | { type: 'OPEN_READER'; doc: ReadingDocument }
  | { type: 'OPEN_READER_FOR_TAB'; tabId?: number }
```

Reader handoff (extension bootstrap → reader-app, via `window.postMessage`):

```ts
{ type: 'CLARITY_REQUEST_DOCUMENT'; docKey: string }
{ type: 'CLARITY_DOCUMENT'; doc: ReadingDocument }
{ type: 'CLARITY_DOCUMENT_ERROR'; message: string }
```

---

## How to change this registry

If a public API change is absolutely necessary:

1. Update this file first.
2. Update `CONTRACTS.md` if the concept is stable.
3. Add or update `tests/contracts/public-api.spec.ts`.
4. Update affected imports.
5. Explain the migration in the PR description.
