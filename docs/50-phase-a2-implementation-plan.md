# 50 — Phase A2 Implementation Plan

## Phase name

Phase A2 — Aging / Fatigue / Presbyopia Profiles

## Phase goal

Finish the aging and fatigue loop already started on `main`:

```text
open a long article
→ start from 中年大字 or 低疲劳听读
→ tune clarity, listening, and rest on the article
→ see the change immediately
→ save 我的阅读方式
→ come back to the same settings
```

The product promise in `docs/36-user-capability-roadmap.md` is:

```text
Your eyes change. The web should adapt.
```

This phase does not claim a clinical benefit. It changes presentation and offers on-device listening and a rest reminder.

## Current baseline

These A2 capabilities are already on `main` (`bfed091`). Later slices must not retune them.

| Capability | Where it lives |
| --- | --- |
| `middle-age-large-print`: 28px, weight 600, line-height 2.0, paragraph spacing 1.5, 26/52 characters, background `#F4E3C1`, text `#1F2328`, link `#2A56A8`, current-paragraph highlight, large controls, listening on, eye rest off, reminder interval 15 | `packages/core/src/profile/presets.ts`, locked by `tests/profile/css-generator.spec.ts` |
| `low-fatigue-audio-assisted`: 23px, weight 450, line-height 1.9, paragraph spacing 1.3, 26/56 characters, background `#F5EFE3`, listening on, rate 0.95, eye rest on, reminder interval 11 | `presets.ts`. The numeric lock is slice A2.0 below. |
| Warm paper on both aging presets, and soft dark on the existing `evening-soft-dark` preset | `presets.ts` |
| Paragraph speech, current-paragraph highlight, listen / pause / next controls | `@clarity/audio`, `AudioControls` |
| Eye-rest overlay only when `audio.eyeRestMode` is true. Copy is 「休息一下眼睛」, 20 second countdown, dismiss 「继续阅读」. Speech may continue. | `useEyeRest`, `EyeRestOverlay` |
| Listen bar, outline, and rest overlay follow `--clarity-*`. Large controls use a 44px target. | `reader-chrome.css`, `tests/reader/reader-chrome.spec.tsx` |
| Saved style 「我的阅读方式」 round-trips the whole `ReadingProfile` | `profile.store.ts` |

`docs/37-visual-profiles-roadmap.md` also names Soft Warm Evening in Tier 2. That label has no preset id in `docs/04-profile-schema.md` or `PRESET_PROFILES`. This phase does not add a preset for it.

`patch-cards/phase-2-aging-fatigue/00-middle-age-large-print-profile.md` and `01-low-fatigue-audio-assisted-profile.md` match shipped behavior. `02-natural-language-profile-adjustment.md` is deprecated. `03-optional-natural-language-shortcuts.md` stays optional and waits until this phase's tuner has passed `docs/51-phase-a2-test-plan.md`.

## What this phase still builds

Comfort Tuner today exposes four controls: `text_size`, `line_spacing`, `background_softness`, `line_width`.

`docs/44-comfort-tuner-design.md` already names the three aging controls. Add those names to `ComfortControlName` and to the registry in the same commit:

```text
text_clarity
audio_assist
eye_rest
```

User-facing labels, also already specified:

```text
文字清晰度
需要时可以朗读当前段落
眼睛累时提醒我休息一下
```

No other public name is introduced. `ReadingProfile`, `ProfilePatch`, preset ids, `IntentName`, and `readComfortControl`'s return type stay as they are. `previewComfort` keeps `value: number`. Switches pass `0` or `1`.

## Control specification

All three go through the existing path:

```text
control value
→ buildPatchFromComfortControl
→ validatePatch
→ applyPatch
→ CSS variables or existing audio / eye-rest readers
```

`ProfilePatch.intent` is the control name, same as `text_size`. These control names are not `IntentName` values.

`buildPatchFromComfortControl` already accepts `number | boolean`. For `audio_assist` and `eye_rest`, `true` is `1` and `false` is `0`. For the four existing controls, a boolean still means "keep the current step".

### 文字清晰度 / `text_clarity`

Range: `400, 450, 500, 550, 600`. Step `50`, large step `100`.

The control position is the snapped `typography.fontWeight`. Opening the tuner does not write a patch.

Each step sets `typography.fontWeight` and `colors.text`. It does not change the link, the quote background, the highlight, the font size, or the page background.

Choose the text ramp with the same predicate `background_softness` already uses: `relativeLuminance(profile.colors.text) >= 0.5` means the page is dark.

Light page, from 轻 to 清楚:

| Weight | Text |
| --- | --- |
| 400 | `#3A3A3A` |
| 450 | `#242424` |
| 500 | `#222323` |
| 550 | `#212226` |
| 600 | `#1F2328` |

`450` is Day Comfort's text. `600` is Middle-Age Large Print's text. Moving the control to the preset's current weight does not recolor those two presets.

Dark page, from 轻 to 清楚:

| Weight | Text |
| --- | --- |
| 400 | `#C8C2B8` |
| 450 | `#E6E0D6` |
| 500 | `#EBE4D8` |
| 550 | `#EFE9E0` |
| 600 | `#F3EDE3` |

`450` is Evening Soft Dark's text. Clearer on a dark page is heavier and slightly brighter. The light-page hexes must not be written onto a dark page. `validatePatch` would drop a dark color on `#121417`, and the weight would change alone.

Every stop above stays at or above 4.5:1 against the light backgrounds `#FFFFFF`, `#FAF8F4`, `#F7F3EA`, `#F4EBDD`, `#F4E3C1`, `#F5EFE3`, `#E8D2A0`, `#ECE3CF`, and against the dark backgrounds `#243040`, `#1A222C`, `#121417`, `#0C0E11`, `#1B1F25`. Slice A2.1 tests that matrix. A stop that fails is not shipped under a nearby hex invented in the component.

Explanations:

```text
已调整：文字更清楚。
已调整：文字更轻。
已调整。
```

The last line is the existing no-change sentence.

### 需要时可以朗读当前段落 / `audio_assist`

Range: `0` to `1`, step `1`.

| Value | Patch |
| --- | --- |
| 1 | `audio.enabled: true`, `audio.autoHighlight: true` |
| 0 | `audio.enabled: false`, `audio.autoHighlight: false` |

Leave `audio.rate` and `audio.eyeRestMode` untouched. The switch shows `AudioControls`. It does not call `play()`.

When `audio.enabled` becomes false while a queue exists, `AudioControls` calls the existing `TTSQueue.pause()` and `setPlaying(false)`. Do not add a method to `TTSQueue`. The next press of 「朗读」 already cancels the previous utterance inside `WebSpeechDriver.speak`.

Explanations:

```text
已调整：可以朗读当前段落。
已调整：不再朗读当前段落。
```

The control shows the words `已开启` or `已关闭` as text.

### 眼睛累时提醒我休息一下 / `eye_rest`

Range: `0` to `1`, step `1`.

| Value | Patch |
| --- | --- |
| 1 | `audio.eyeRestMode: true`. If `behavior.breakReminderMinutes` is outside 10–15, also set it to the value clamped into 10–15. |
| 0 | `audio.eyeRestMode: false` only. |

Evening Soft Dark stores 13. Middle-Age Large Print stores 15. Low Fatigue stores 11. Turning the switch on for those three changes only `eyeRestMode`. Day Comfort stores 18, which is outside 10–15, so turning the switch on there also sets the interval to 15.

The overlay stays hidden until `EyeRestTimer` fires. Turning the switch on must not mount `EyeRestOverlay` in that turn. Dismiss stays 「继续阅读」.

Explanations:

```text
已调整：眼睛累时会提醒休息。
已调整：不再提醒休息。
```

The control shows `已开启` or `已关闭` as text.

## Implementation sequence

Each slice is one commit. Run the slice's tests before the next slice.

### A2.0 — Lock the aging presets

Tests only. No preset edits unless an assertion shows the table in "Current baseline" is wrong. In that case, stop and report the mismatch.

Files:

- `tests/profile/css-generator.spec.ts`

Assert `low-fatigue-audio-assisted` CSS variables and the audio flags in the baseline table. Assert `middle-age-large-print` has listening on and `eyeRestMode` off.

```bash
pnpm test tests/profile/css-generator.spec.ts
```

### A2.1 — Pure comfort controls

Files:

- `packages/core/src/profile/comfort-controls.ts`
- `docs/22-api-registry.md` (list the seven `ComfortControlName` members next to the existing type)
- `tests/profile/comfort-controls.spec.ts`
- `tests/contracts/public-api.spec.ts`

`COMFORT_CONTROL_RANGES` must include `text_clarity`, `audio_assist`, and `eye_rest`, because it is keyed by `ComfortControlName`.

```bash
pnpm test tests/profile/comfort-controls.spec.ts
pnpm test tests/contracts/public-api.spec.ts
```

### A2.2 — Tuner surface

Put `文字清晰度` after `每行长度`, using the existing slider row: minus button, range input, plus button, visible state 「当前…」, scale 「轻 — 清楚」. Words for the three bands: `较轻`, `适中`, `清楚`.

Put the two switches after that slider. Each switch is a `button type="button"` with `aria-pressed` and visible `已开启` / `已关闭`. Reuse `clarity-tuner-control`, `clarity-tuner-label`, and `clarity-tuner-action`. Minimum target 44px. Keyboard: the slider keeps Arrow, Shift+Arrow, Home, and End; each switch toggles on Enter and Space.

Announcements reuse the existing polite live region and its settle delay. A drag announces after the value settles, not on every pointer frame.

Files:

- `packages/reader-app/src/components/ComfortTuner.tsx`
- `packages/reader-app/src/components/AudioControls.tsx`
- `packages/reader-app/src/styles/comfort-tuner.css`
- `tests/reader/comfort-tuner.spec.tsx`
- `tests/reader/eye-rest.spec.tsx`
- `tests/reader/reader-chrome.spec.tsx` only if the new targets need a chrome assertion

`profile.store.ts` stays unchanged while `previewComfort` can accept the numeric step these controls emit.

```bash
pnpm test tests/reader/comfort-tuner.spec.tsx
pnpm test tests/reader/eye-rest.spec.tsx
pnpm test tests/reader/reader-chrome.spec.tsx
```

### A2.3 — Saved style keeps the three settings

The storage path already writes the whole profile. Add a reader test that saves after the three controls move, reloads, and gets the same weight, text color, `audio.enabled`, `audio.autoHighlight`, `audio.eyeRestMode`, and `breakReminderMinutes`. Reset returns to the preset those controls started from. Undo restores one step. Switching to a built-in preset and back to 「我的阅读方式」 keeps the snapshot.

Files:

- `tests/reader/profile-persistence.spec.tsx`
- `tests/reader/profile-switcher.spec.tsx` only if the saved-style case needs the new fields

```bash
pnpm test tests/reader/profile-persistence.spec.tsx
pnpm test tests/reader/profile-switcher.spec.tsx
```

## Forbidden

- No new `ReadingProfile` field, preset id, `IntentName`, or `TTSQueue` method.
- No CSS written by `ai-controller`.
- No DOM or storage writes in `core`.
- No `chrome.*` in `reader-app`.
- No speech from the audio switch itself.
- No eye-rest overlay at the moment the switch turns on.
- No medical claim, diagnosis, or symptom score in the interface.
- No natural-language box on this path.
- No change to the four A1 control ranges or their explanation sentences.

## Engineering acceptance

After A2.3:

```bash
pnpm test
pnpm --filter @clarity/core build
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/audio build
pnpm --filter @clarity/extension build
```

Then run the manual checklist in `docs/51-phase-a2-test-plan.md` in the playground and in the unpacked extension. The user-validation gate in that same document is outside these commits. Engineering acceptance can land before the eight sessions exist. Phase A2 is complete only when that gate passes.

## Completion

Engineering is done when a person can, on one article:

```text
open 中年大字
→ make the type clearer
→ turn listening on or off without speech starting by itself
→ turn the rest reminder on or off without an immediate overlay
→ save 我的阅读方式
→ reload and find those three settings again
```

Phase A2 is done when that loop also meets the validation gate: at least 5 of 8 completed sessions report a meaningful comfort improvement, as defined in `docs/51-phase-a2-test-plan.md`.
