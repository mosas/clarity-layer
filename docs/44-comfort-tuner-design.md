# 44 — Comfort Tuner Design

## Purpose

Comfort Tuner is the primary interaction model for the **Visual Comfort Track**.

It helps users who can see the page tune visual presentation through direct manipulation and live preview.

It is not the primary interface for blind or screen-reader users. Those users enter **Semantic Access Mode**.

See also:

```text
docs/45-semantic-access-mode.md
```

---

## Core distinction

```text
Comfort Tuner = visual presentation tuning
Semantic Access = non-visual page understanding and navigation
```

Do not merge these modes.

---

## Product principle

Comfort Tuner must itself be accessible.

A tool that helps users reduce reading burden cannot require users to first endure a tiny, confusing, low-contrast, hard-to-operate settings panel.

```text
The tuner must not become a new barrier.
```

---

## Why Comfort Tuner exists

Users should not need to type or speak phrases like:

```text
字大一点
背景太刺眼
行距宽一点
眼睛累了
晚上
开始朗读
```

Those phrases are useful as internal intent examples, but not as the primary interface for Phase 1–3.

The better interaction is:

```text
drag → see change → feel better → save
```

---

## Product name

Use:

```text
Comfort Tuner
舒适调节
```

Avoid:

```text
Settings
Accessibility Options
Advanced CSS
AI Chat
Prompt
```

This is not a settings form. It is a live comfort surface.

---

## Layout recommendation

Use a right-side drawer on desktop and a bottom sheet on narrow screens.

```text
┌──────────────────────────────┬────────────────────┐
│                              │ 舒适调节            │
│        Reading area           │ 当前：白天舒适       │
│                              │                    │
│  Article updates live         │ 字的大小  [-] [ + ] │
│                              │ 行间距离  [-] [ + ] │
│                              │ 背景感觉  [-] [ + ] │
│                              │ 每行长度  [-] [ + ] │
│                              │ 文字清晰  [-] [ + ] │
│                              │                    │
│                              │ [恢复默认] [保存]   │
└──────────────────────────────┴────────────────────┘
```

The article must remain visible while controls are adjusted.

---

## Comfort Tuner must follow user's ability state

If the user needs large text, the tuner must be large.
If the user needs high contrast, the tuner must be high contrast.
If the user needs reduced motion, the tuner must avoid animation.
If the user uses keyboard, every control must be reachable.
If the user uses a screen reader, every control must have a clear accessible name and state.

---

## Accessibility requirements for the tuner itself

### 1. Large targets

Minimum target size:

```text
44px × 44px
```

Recommended:

```text
48px × 48px or larger
```

Slider thumb:

```text
minimum 24px
```

Buttons:

```text
minimum height 44px
```

---

### 2. Visible text labels

No icon-only controls.

Every control must have visible text:

```text
字的大小
行与行的距离
背景感觉
每行长度
文字清晰度
```

---

### 3. No color-only state

Do not represent state by color alone.

Bad:

```text
green = on
blue border = active
red = error
```

Required:

```text
已开启
已关闭
当前使用中
推荐
需要调整
```

Use color + text + icon/shape where possible.

---

### 4. Slider is not the only input

Every slider must also have step buttons:

```text
[-] 字的大小 [slider] [+]
```

Keyboard support:

```text
ArrowLeft / ArrowRight = small step
Shift + ArrowLeft / Shift + ArrowRight = large step
Home / End = min / max
```

---

### 5. Respect active profile

The tuner chrome must follow active profile constraints:

- large text profile → tuner text also larger;
- high contrast profile → tuner uses high contrast;
- glare sensitive profile → tuner avoids bright white;
- reduced motion profile → tuner avoids animation.

---

### 6. Stable live preview

Live preview must not cause discomfort.

Requirements:

- no flashing;
- no layout jump;
- no sudden scroll reset;
- no aggressive transition;
- current reading position remains stable.

Default transition should be none or very subtle.

---

### 7. Screen reader support

Controls must have meaningful accessible labels and values.

Examples:

```text
字的大小，当前较大，使用左右方向键调整
背景感觉，当前柔和
需要时可以朗读当前段落，已开启
```

Live announcements must be debounced.

Do not announce every slider frame.

Use a polite announcement after adjustment settles:

```text
已调整：字更大，背景更柔和。
```

---

### 8. Undo and reset are always visible

Required actions:

```text
撤回刚才的调整
恢复默认
保存为我的阅读方式
完成
```

Users must never feel they have permanently broken the reading view.

---

## Controls

### Text Size

User-facing label:

```text
字的大小
小 — 大
```

Internal mapping:

```text
fontSize: 18px → 30px
```

Do not show pixels in the UI.

---

### Line Spacing

User-facing label:

```text
行与行的距离
紧 — 松
```

Internal mapping:

```text
lineHeight: 1.45 → 2.0
paragraphSpacing: 1.0 → 1.5
```

Do not use the term `line-height` in user-facing UI.

---

### Background Softness

User-facing label:

```text
背景感觉
亮 — 柔和
```

Internal mapping should use safe preset stops:

```text
#FFFFFF
#FAF8F4
#F7F3EA
#F4EBDD
```

---

### Line Width

User-facing label:

```text
每行长度
长 — 短
```

Internal mapping:

```text
maxCharsPerLineChinese: 42 → 26
maxWidth: 760px → 560px
```

---

### Text Clarity

User-facing label:

```text
文字清晰度
轻 — 清楚
```

Internal mapping:

```text
fontWeight: 400 → 600
textColor: #3A3A3A → #1F2328
```

Do not expose "contrast ratio" as the label in Phase 1–2.

---

### Audio Assist

User-facing label:

```text
需要时可以朗读当前段落
```

Internal mapping:

```text
audio.enabled: boolean
audio.autoHighlight: boolean
```

---

### Eye Rest

User-facing label:

```text
眼睛累时提醒我休息一下
```

Internal mapping:

```text
audio.eyeRestMode: boolean
behavior.breakReminderMinutes: 10–15
```

---

## Architecture

Add a pure function layer:

```ts
export type ComfortControlName =
  | 'text_size'
  | 'line_spacing'
  | 'background_softness'
  | 'line_width'
  | 'text_clarity'
  | 'audio_assist'
  | 'eye_rest'

export function buildPatchFromComfortControl(
  control: ComfortControlName,
  value: number | boolean,
  currentProfile: ReadingProfile
): ProfilePatch
```

Preferred location:

```text
packages/core/src/profile/comfort-controls.ts
```

Reason:

- pure function;
- no DOM;
- no React;
- no AI;
- easy to test;
- usable by reader app and future settings surfaces.

---

## Relationship to natural language

Natural language is optional.

```text
Track A primary: Comfort Tuner
Track A optional: natural-language shortcut
Track B primary: Semantic Access commands
```

Examples like `字大一点` are useful for shortcuts and tests, but not as the main visual-user path.

---

## Acceptance for MVP

Comfort Tuner MVP is ready when:

- users can open it without leaving the article;
- changing any slider updates the article immediately;
- each slider also has +/- controls;
- all controls are keyboard reachable;
- labels are visible and non-technical;
- state is not color-only;
- tuner follows active profile text size and contrast;
- live preview does not cause layout jumps;
- users can reset and undo;
- screen reader announcements are debounced;
- all changes are expressed as `ProfilePatch`;
- no LLM is required.
