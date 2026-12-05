# 37 — Visual Profiles Roadmap

## Purpose

This document defines the profile ladder for sighted users and users with partial visual access.

The key principle:

> Visual accessibility is not one setting. It is a set of problem-specific profiles, tuned through direct live adjustment.

See also:

```text
docs/44-comfort-tuner-design.md
```

---

## Interaction model

Profiles provide good starting points.

Comfort Tuner lets users refine them without understanding technical terms.

```text
Choose profile
→ adjust comfort controls
→ live preview
→ save as my reading profile
```

Do not force Phase 1–3 users to type or speak natural-language commands.

---

## Profile tiers

### Tier 1 — Reader comfort profiles

For normal-vision long-form readers.

```text
Day Comfort
Evening Soft Dark
Clean Longform
```

Purpose:

- remove clutter
- improve typography
- create stable article rendering
- support preferences without exposing CSS

Primary controls:

```text
字的大小
行与行的距离
背景感觉
每行长度
```

---

### Tier 2 — Aging / fatigue profiles

For users with eye fatigue, presbyopia, astigmatism, near-sightedness, or screen sensitivity.

```text
Middle-Age Large Print
Low Fatigue Audio-Assisted
Soft Warm Evening
```

Purpose:

- reduce visual effort
- increase type size and weight
- reduce glare
- shorten line length
- add listening and rest support

Additional controls:

```text
文字清晰度
需要时可以朗读当前段落
眼睛累时提醒我休息一下
```

---

### Tier 3 — Specialized visual impairment profiles

For users whose visual channel has specific constraints.

```text
High Contrast Low Vision
Zoom / Reflow Friendly
Color Vision Safe
Glare Sensitive
Narrow Focus
```

Purpose:

- increase contrast
- avoid color-only meaning
- support zoom without horizontal scrolling
- reduce glare sensitivity
- improve current-position tracking

These profiles should be validated with target users before being called stable.

---

## Comfort controls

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

---

### Background Softness

User-facing label:

```text
背景感觉
亮 — 柔和
```

Internal mapping:

```text
#FFFFFF → #FAF8F4 → #F7F3EA → #F4EBDD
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

---

## Profile specifications

### Day Comfort

Use when:

- normal daytime reading
- long-form articles
- user wants clean but not aggressive styling

Core settings:

```text
fontSize: 21px
fontWeight: 450
lineHeight: 1.7
background: warm paper
text: dark neutral
outline: on
progress: on
```

---

### Evening Soft Dark

Use when:

- low-light reading
- evening reading
- user wants less light

Core settings:

```text
fontSize: 22px
lineHeight: 1.8
background: near-black blue/gray
text: warm off-white
reduceMotion: true
currentParagraphHighlight: true
```

---

### Middle-Age Large Print

Use when:

- user wants larger text
- user is 40+
- presbyopia or early aging vision
- long screen reading causes fatigue

Core settings:

```text
fontSize: 28px
fontWeight: 600
lineHeight: 2.0
paragraphSpacing: 1.5
Chinese line width: 26 chars
English line width: 52 chars
background: warm cream (#F4E3C1)
text: strong dark gray
link: #2A56A8
largeControls: true
currentParagraphHighlight: true
```

---

### Low Fatigue Audio-Assisted

Use when:

- user wants to continue reading without staring at the screen
- user is reading late or for a long session
- user wants rest and listening support

Core settings:

```text
fontSize: 23px
lineHeight: 1.9
audio.enabled: true
audio.rate: 0.95
audio.autoHighlight: true
eyeRestMode: true
breakReminderMinutes: 10–15
```

---

### High Contrast Low Vision

Use when:

- low contrast text is unreadable
- user needs strong luminance contrast
- user zooms frequently

Core settings:

```text
fontSize: 26–32px
fontWeight: 600
lineHeight: 1.8–2.0
contrast target: >= 7:1 when possible
largeControls: true
focusRing: enhanced
links: underlined
```

Guardrails:

- never allow text/background below WCAG AA threshold
- prefer luminance contrast over hue contrast

---

### Zoom / Reflow Friendly

Use when:

- user zooms 200–400%
- horizontal scrolling breaks reading
- user needs one-column layouts

Core settings:

```text
single column
no fixed-width reader chrome
large hit targets
sticky controls collapse into bottom sheet
images max-width: 100%
tables converted or scroll-contained
```

Guardrails:

- no horizontal body scroll at large zoom
- controls remain reachable

---

### Color Vision Safe

Use when:

- red/green or other color distinctions are unreliable
- forms/charts/status markers rely on color

Core settings:

```text
links always underlined
status = color + icon + text
evaluation labels never color-only
high luminance difference
patterns or symbols for categorical labels
```

Non-goal:

- do not promise to "fix color blindness"

Goal:

- ensure meaning is not trapped in color alone

---

### Glare Sensitive

Use when:

- white backgrounds are painful
- dark mode is too harsh
- user wants soft contrast

Core settings:

```text
background: warm muted paper or soft dark
text: high enough contrast but not pure black/white when avoidable
highlight: low saturation
animation: reduced
```

Guardrails:

- maintain readable contrast
- avoid bright saturated highlight colors

---

### Narrow Focus

Use when:

- user has trouble tracking long lines
- visual field is narrow
- user loses place easily

Core settings:

```text
short line width
current paragraph highlight
next/previous paragraph controls
strong section marker
optional line focus
```

---

## Development order

```text
1. Day Comfort and Evening Soft Dark
2. Comfort Tuner basic controls
3. Middle-Age Large Print
4. Comfort Tuner aging controls
5. Low Fatigue Audio-Assisted
6. High Contrast Low Vision
7. Color Vision Safe
8. Zoom / Reflow Friendly
9. Glare Sensitive
10. Narrow Focus
```

The first five can ship before recruiting specialized visual-impairment testers.
The latter five should be validated with target users before being called stable.
