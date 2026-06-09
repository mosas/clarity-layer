# 43 — Roadmap Evidence Matrix

## Purpose

This matrix links the user-capability roadmap to evidence.

No roadmap stage should advance without answering:

1. Who is the target user?
2. What are they complaining about?
3. What do they currently do instead?
4. What evidence supports this?
5. What should Clarity build?
6. What remains unvalidated?

---

## Phase 1 — Personalized Reader Profiles

### Target users

Normal-vision long-form readers.

### Observed complaints

- Web pages are cluttered.
- Ads, popups, navigation, recommendations, comments, and cookie prompts interrupt reading.
- Typography varies across sites.
- Existing browser reader modes do not work everywhere.

### Existing workarounds

- Just Read
- Edge Immersive Reader
- ReadBee
- Safari Reader
- browser zoom
- custom CSS

### Evidence type

- Product evidence
- Extension reviews
- Existing feature adoption

### Confidence

High.

### MVP feature implication

Build:

- article extraction
- clean reader view
- profile switcher
- CSS-variable driven render
- outline
- reading position

### Still to validate

- Whether users prefer named profiles over sliders.
- Whether natural-language adjustment is desired by normal readers or mainly by fatigue users.

---

## Phase 2 — Aging / Fatigue / Presbyopia Profiles

### Target users

Users with aging vision, presbyopia, astigmatism, near-sightedness, screen sensitivity, or digital eye fatigue.

### Observed complaints

- Text is too small.
- Reading long web pages causes eye strain.
- Bright backgrounds are harsh.
- Font rendering and display settings affect comfort.
- Users often need reading glasses or manual zoom.

### Existing workarounds

- Ctrl + scroll / browser zoom
- larger OS text
- dark mode
- Night Shift
- anti-glare glasses
- external monitors
- disabling font smoothing / dithering
- reader-mode extensions

### Evidence type

- Forum complaints
- Product reviews
- WCAG support for older users and low vision usability

### Confidence

High.

### MVP feature implication

Build:

- Middle-Age Large Print profile
- Low Fatigue Audio-Assisted profile
- warm paper background
- larger font size and heavier font weight
- increased line height
- short line width
- paragraph highlight
- read aloud
- eye-rest overlay
- rule-based natural-language adjustment

### Still to validate

- Exact default values for font size, line height, width, and background.
- Whether users prefer warm light, soft dark, or system-aware mode.
- Whether eye-rest reminder should be automatic or opt-in.

---

## Phase 3 — Specialized Visual Profiles

### Target users

Low vision, color vision deficiency, glare sensitivity, contrast sensitivity loss, field loss.

### Observed complaints

- Low contrast text becomes unreadable.
- Thin fonts and low-contrast borders are hard to see.
- Zooming can break layout and cause horizontal scrolling.
- Color-only status indicators are confusing or inaccessible.
- Bright white backgrounds can be painful.
- Long lines and lack of focus markers make tracking difficult.

### Existing workarounds

- OS magnifier
- browser zoom
- high contrast mode
- custom CSS
- Dark Reader
- color-blind simulators/checkers
- copying content into another tool

### Evidence type

- WCAG Contrast Minimum
- WCAG Use of Color
- WCAG Reflow guidance
- Color vision deficiency awareness sources

### Confidence

High, but heterogeneous.

### MVP feature implication

Do not build one generic profile.

Build multiple profiles:

```text
High Contrast Low Vision
Zoom / Reflow Friendly
Color Vision Safe
Glare Sensitive
Narrow Focus
```

### Still to validate

- Which visual profiles should ship first.
- Whether color vision users want global transformation or semantic redundancy.
- How far we can go with profiles before needing page-specific semantic rewriting.

---

## Phase 4 — Non-Visual Reading Layer

### Target users

Blind users and screen-reader users who need faster semantic understanding of web pages.

### Observed complaints

- CAPTCHA blocks access.
- Complex forms are difficult.
- Buttons and links have unclear names.
- Dynamic page changes are confusing.
- Missing headings and poor structure increase exploration cost.
- Too many navigation items create noise.

### Existing workarounds

- JAWS / NVDA / VoiceOver
- headings navigation
- find-in-page
- skip links
- asking sighted assistance
- copying content elsewhere

### Evidence type

- WebAIM Screen Reader User Survey
- accessibility community surveys
- screen-reader guidance

### Confidence

Very high.

### MVP feature implication

Build semantic non-visual reading, not "screen-reader replacement".

P0:

- page briefing
- non-visual outline
- structure-aware reading
- where-am-I command
- repeat / next / previous commands
- basic image/table descriptions

### Still to validate

- Whether users want this as a separate reader surface or as a screen-reader companion layer.
- Which commands are natural.
- How much summarization is acceptable before it feels like content loss.

---

## Phase 5 — Non-Visual Interaction Layer

### Target users

Blind and low-vision users, and later severe motor-impaired users, who need help completing web tasks.

### Observed complaints

- Identity verification assumes visual interaction.
- Document upload and selfie matching are difficult.
- Liveness checks are inaccessible.
- Inaccessible error messages lead to repeated failure.
- Users may need to rely on others for sensitive workflows.
- Government and healthcare services can become inaccessible.

### Existing workarounds

- phone support
- in-person visits
- caregiver or family assistance
- insecure manual notes or password workarounds
- abandoning the task

### Evidence type

- BLV identity verification research
- Reddit-based research data
- screen-reader survey issues around forms and CAPTCHA
- W3C COGA task guidance

### Confidence

Medium-high.

Need is real, but autonomous execution risk is high.

### MVP feature implication

Build in this order:

1. task detection
2. form semantic model
3. field briefing
4. conversational filling
5. error explanation
6. safe confirmation
7. low-risk submission only

### Still to validate

- Which task category should be first.
- Trust thresholds.
- Confirmation wording.
- Whether users want agent action or guided action.
- How to handle high-risk domains.

---

## Roadmap implication

Update the development roadmap from technical modules to user capability stages:

```text
Phase 0 — Build Stabilization
Phase 1 — Personalized Reader Profiles
Phase 2 — Aging / Fatigue / Presbyopia Profiles
Phase 3 — Specialized Visual Profiles
Phase 4 — Non-Visual Reading Layer
Phase 5 — Non-Visual Interaction Layer
Phase 6 — Information Equality Agent Layer
```

The technical modules remain the same, but they should be sequenced by user capability, not by package dependency order.

---

## Immediate recommendation

Before rewriting `docs/08-roadmap.md`, add a new roadmap document:

```text
docs/36-user-capability-roadmap.md
```

It should reference this evidence matrix and explicitly mark confidence level per phase.
