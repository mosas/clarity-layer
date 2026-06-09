# 40 — User Evidence Report

## Purpose

This document validates the user assumptions behind Clarity Layer's roadmap before we rewrite the roadmap around user capability stages.

The key question:

> Are the target users and needs real, or are we projecting our own product philosophy onto them?

Short answer: the user ladder is directionally valid, but different stages have different evidence strength.

---

## Evidence summary

| Phase | Target users | Need reality | Evidence strength | Product implication |
|------|--------------|--------------|-------------------|--------------------|
| Phase 1 | Normal-vision long-form readers | Real | High | Build, but do not position as the main differentiation. |
| Phase 2 | Aging vision, presbyopia, fatigue, astigmatism, screen-sensitive users | Real | High | Make this the first differentiated wedge. |
| Phase 3 | Low vision, color vision deficiency, glare sensitivity, field-loss users | Real, but heterogeneous | High | Split into multiple visual profiles, not one generic profile. |
| Phase 4 | Blind users needing non-visual web information access | Real | Very high | Build semantic non-visual reading, not a screen-reader replacement claim. |
| Phase 5 | Blind / low-vision / severe motor users needing task completion | Real, but high-risk | Medium-high | Start with task understanding + confirmation, not autonomous submission. |

---

## Phase 1 — Normal-vision long-form readers

### What users complain about

Users want cleaner article pages, fewer distractions, and more control over reading presentation. This is already validated by products such as Just Read, Edge Immersive Reader, ReadBee, Safari Reader, and Dark Reader.

Observed complaints:

- ads, sidebars, popups, comments, cookie prompts
- inconsistent typography across websites
- lack of reliable reader mode on every article page
- desire to customize font size, line width, background, and theme

### Existing workarounds

- browser reader modes
- Just Read / ReadBee / similar extensions
- Dark Reader
- manual zoom
- custom CSS/user styles

### Product implication

Phase 1 is necessary because it establishes trust: users must first believe Clarity can reliably clean and re-render pages.

But Phase 1 is not enough as positioning. The market already has reader-mode tools. Our differentiation begins when profiles become user-state-aware rather than merely theme-aware.

---

## Phase 2 — Aging vision, presbyopia, and visual fatigue

### What users complain about

This group often does not identify as disabled. They say things like:

- text is too small
- default display resolution makes reading glasses necessary
- font smoothing / dithering / flicker may cause discomfort
- white backgrounds feel harsh
- long screen sessions cause headache, dizziness, nausea, or eye strain
- users spend time tweaking system settings, brightness, contrast, Night Shift, dark mode, larger text, or external displays

### Existing workarounds

- browser zoom
- larger OS text setting
- Dark Mode / Night Shift
- external monitors
- anti-glare glasses
- disabling font smoothing or dithering
- reader-mode extensions
- note-taking or copy-to-Markdown workflows

### Product implication

This is the strongest first wedge for Clarity Layer.

The product should not present itself as a medical tool. It should say:

> Your eyes change. The web should adapt.

P0 features:

- Middle-Age Large Print profile
- Low Fatigue Audio-Assisted profile
- warm background
- larger font and heavier weight
- wider line height
- shorter line length
- paragraph focus
- optional read-aloud
- gentle eye-rest reminder

---

## Phase 3 — Low vision and color vision differences

### What users complain about

This is not one group. It includes multiple visual needs:

1. Low vision: needs larger text, strong contrast, robust focus, and zoom-safe layouts.
2. Contrast sensitivity loss: faint text and thin fonts become unreadable.
3. Glare sensitivity: bright white and high luminance backgrounds can be painful.
4. Color vision deficiency: meaning conveyed only by color becomes inaccessible.
5. Field loss / narrow usable vision: needs short lines, strong current-position cues, and sequential navigation.

### Existing workarounds

- browser zoom
- OS magnifier
- high contrast mode
- custom CSS
- Dark Reader
- color-blind simulators / checkers for designers
- manual copying into a preferred editor

### Product implication

Do not build one generic "visual impairment profile".

Build profiles by problem:

- High Contrast Low Vision
- Zoom / Reflow Friendly
- Color Vision Safe
- Glare Sensitive
- Narrow Focus / Field-Loss Friendly

P0 should include only profiles that can be expressed safely through existing `ReadingProfile` fields.

---

## Phase 4 — Blind users and non-visual reading

### What users complain about

Screen reader users do not merely need text read aloud. They need structure and intent:

- CAPTCHA remains a major blocker
- headings are crucial for navigation
- buttons and links often have unclear names
- complex forms are difficult
- dynamic page changes are confusing
- too many navigation items create noise
- missing headings and poor structure increase exploration cost

### Existing workarounds

- screen readers such as JAWS, NVDA, VoiceOver
- heading navigation
- find-in-page
- skip links when available
- asking sighted help
- copying content into simpler environments

### Product implication

Do not claim "replace screen readers" in early phases.

Position as:

> A semantic page understanding layer that reduces the need to traverse DOM noise.

P0 Phase 4 capability:

- page briefing
- non-visual outline
- structure-aware reading
- where-am-I command
- image/table basic descriptions
- voice or keyboard navigation over semantic blocks

---

## Phase 5 — Non-visual interaction and task completion

### What users complain about

High-stakes online workflows, especially identity verification and government services, are often visually assumed:

- selfie matching
- liveness checks
- document capture
- inaccessible kiosks
- repeated login failures
- inaccessible error messages
- dependence on others for sensitive workflows

These are not mere usability issues. They can become privacy, security, and autonomy problems.

### Existing workarounds

- phone support
- in-person visits
- relying on friends, family, or caregivers
- storing passwords or instructions in less secure ways
- abandoning the task

### Product implication

This stage is real but should be approached carefully.

Build order:

1. Task detection
2. Form semantic model
3. Field briefing
4. Conversational filling
5. Error explanation
6. Safe confirmation
7. Low-risk submission only

Do not start with fully autonomous task execution.

---

## Confidence levels

| Confidence | Meaning |
|-----------|---------|
| High | Supported by multiple product signals, standards, community complaints, or research. |
| Medium-high | Supported by credible research/community evidence, but implementation risk is high. |
| Medium | Directionally plausible but requires direct user interviews. |
| Low | Speculative; do not build before research. |

---

## Final product judgment

The user ladder is valid, but the roadmap should not jump directly from reader profiles to blind task agents.

The correct order is:

```text
1. Clean personalized reading
2. Aging / fatigue / presbyopia reading
3. Specialized visual profiles
4. Non-visual reading
5. Non-visual interaction
6. Cross-disability information equality layer
```

Phase 2 should become the first differentiated wedge.
