# 41 — Search Keywords and Sources

## Purpose

This document records the search strategy used to validate the roadmap's target users and needs.

It is not a complete market research report. It is the first evidence pass.

---

## Source categories

### 1. Product evidence

Used to validate normal-reader and eye-fatigue reader-mode demand.

Examples:

- Just Read
- Edge Immersive Reader
- ReadBee
- Dark Reader
- Safari Reader

What to look for:

- user count
- product positioning
- feature list
- reviews and complaints
- pricing tiers
- privacy claims

---

### 2. Standards evidence

Used to validate low vision, color vision, cognitive, and interaction needs.

Sources:

- W3C WCAG 2.2
- W3C Understanding Contrast Minimum
- W3C Understanding Use of Color
- W3C Reflow guidance
- W3C COGA: Making Content Usable for People with Cognitive and Learning Disabilities

What to extract:

- contrast thresholds
- color-not-only rules
- reflow requirements
- text spacing considerations
- task clarity and error-prevention patterns
- personalization requirements

---

### 3. Survey evidence

Used to validate blind / screen-reader user pain points.

Sources:

- WebAIM Screen Reader User Survey #10
- community web accessibility surveys involving r/blind and other disability communities

What to extract:

- navigation strategies
- most problematic page elements
- screen reader / browser combinations
- mobile usage
- perceived accessibility progress

---

### 4. Research evidence

Used to validate complex task and interaction needs.

Sources:

- BLV identity verification research
- BLV digital content creation research
- accessible authentication studies
- HCI accessibility papers

What to extract:

- high-risk workflows
- dependence on others
- privacy and security harms
- inaccessible visual assumptions
- desired autonomy and creation parity

---

### 5. Community evidence

Used to capture language users actually use.

Possible sources:

- Reddit: `r/Blind`, `r/ColorBlind`, `r/ScreenSensitive`, `r/lowvision`, `r/accessibility`, `r/AskOldPeople`, `r/Monitors`, `r/Mac`
- MacRumors forums
- LEDStrain forums
- product reviews
- browser extension reviews

What to extract:

- exact complaint phrases
- workaround lists
- emotional intensity
- situations that make users abandon tasks
- things users ask for repeatedly

---

## Search keyword sets

### Normal reader / clutter

```text
reader mode website clutter
reader mode extension reviews
Just Read Chrome extension reviews
ReadBee reader mode eye strain
Edge Immersive Reader read aloud line focus
```

### Aging vision / fatigue

```text
eye strain computer reading font size
websites font too small old eyes
presbyopia computer reading web pages
reading glasses default resolution computer
screen sensitive eye strain browser
MacBook eye strain font smoothing dithering
```

### Low vision

```text
low vision web accessibility font size contrast reflow
WCAG low vision contrast text spacing reflow
browser zoom horizontal scrolling low vision
large print web reading accessibility
```

### Color vision deficiency

```text
color blind website red green error
color blind accessibility form validation
WCAG use of color not only indicator
color coded chart color blind complaints
```

### Blind / screen reader

```text
screen reader website CAPTCHA forms complaints
WebAIM screen reader survey problematic items
blind users complex forms websites
screen reader headings navigation survey
blind users inaccessible buttons links forms
```

### Task interaction / identity verification

```text
blind users identity verification document upload liveness check
blind low vision government services identity verification
screen reader authentication CAPTCHA selfie matching
blind users online appointment form accessibility
```

### Google Trends keyword set

Use Google Trends manually to compare 5-year and 12-month interest:

```text
reader mode
read aloud webpage
eye strain computer
font too small website
large print
low vision accessibility
screen reader
CAPTCHA accessibility
color blind accessibility
website color contrast
```

---

## Evidence capture template

Use this format when adding new evidence:

```markdown
## Source title

URL:
Date accessed:
Source type: product / survey / standard / research / community
Target user:
Relevant phase:

### Observed complaint

> Quote or paraphrase.

### Workaround

What users currently do.

### Product implication

What Clarity Layer should build or avoid.

### Confidence impact

Raises / lowers confidence for which phase.
```
