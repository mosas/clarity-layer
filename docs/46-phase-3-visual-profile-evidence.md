# 46 — Phase 3 Visual Profile Evidence

## Purpose

Phase 3 visual profiles must be evidence-backed.

They are not aesthetic themes. They are ability-oriented starting points for users with specific visual access needs.

The goal is to convert external standards, research-backed guidelines, and accessibility practices into safe default profiles that users can tune further through Comfort Tuner.

---

## Core principle

```text
Guidelines define safe boundaries.
Default profiles provide good starting points.
Comfort Tuner lets users adapt to their own body state.
User testing calibrates the defaults over time.
```

No Phase 3 profile should claim to diagnose, treat, or fully solve a vision condition.

---

## Evidence source classes

### 1. International web accessibility standards

Primary references:

- W3C WCAG 2.2 — https://www.w3.org/TR/WCAG22/
- W3C Understanding Contrast Minimum — https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum
- W3C Understanding Use of Color — https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html
- W3C Understanding Reflow — https://www.w3.org/WAI/WCAG21/Understanding/reflow.html
- W3C Understanding Text Spacing — https://www.w3.org/WAI/WCAG21/Understanding/text-spacing.html
- W3C Designing for Web Accessibility Tips — https://www.w3.org/WAI/tips/designing/

Role in Clarity Layer:

- define minimum contrast thresholds;
- prevent color-only meaning;
- require reflow under zoom;
- ensure spacing changes do not break layout;
- ensure interactive elements remain identifiable.

---

### 2. Low vision and large-print guidance

Primary references:

- W3C Accessibility Requirements for People with Low Vision — https://www.w3.org/TR/low-vision-needs/
- American Printing House for the Blind Large Print Guidelines — https://www.aph.org/resources/large-print-guidelines/
- APH Research-Based Large Print Guidelines PDF — https://media.aph.org/app/uploads/2022/04/Research-Based-Large-Print-Guidelines.pdf
- American Council of the Blind Large Print Guidelines — https://www.acb.org/large-print-guidelines
- RNIB / clear print and colour contrast resources — https://www.rnib.org.uk/ and related RNIB documents

Role in Clarity Layer:

- inform large-print starting sizes;
- support single-column preference;
- justify shorter line lengths;
- justify left-aligned, ragged-right layouts;
- avoid italics, all caps, dense columns, and unnecessary underlining for body text.

---

### 3. Platform and service design guidance

Primary references:

- Apple Human Interface Guidelines — Accessibility — https://developer.apple.com/design/human-interface-guidelines/accessibility
- Apple App Store Connect Sufficient Contrast evaluation criteria — https://developer.apple.com/help/app-store-connect/manage-app-accessibility/sufficient-contrast-evaluation-criteria
- NHS Digital Service Manual — Colour — https://service-manual.nhs.uk/design-system/styles/colour
- NHS Digital Service Manual — Accessibility Design — https://service-manual.nhs.uk/accessibility/design
- Microsoft Inclusive Design — https://inclusive.microsoft.design/

Role in Clarity Layer:

- reinforce larger text, sufficient contrast, and adaptable UI;
- support non-pure-white background tint to reduce page glare;
- emphasize inclusive design as designing for one and extending to many;
- avoid over-reliance on overlay-style widgets.

---

### 4. Future / experimental contrast models

Primary references:

- APCA Readability Criterion — https://readtech.org/ARC/
- SAPC/APCA documentation — https://github.com/Myndex/SAPC-APCA
- W3C WCAG 3.0 draft — https://www.w3.org/TR/wcag-3.0/

Role in Clarity Layer:

- inform future contrast evaluation beyond WCAG 2.x;
- do not replace WCAG 2.2 compliance checks yet;
- optional secondary metric for future readability tuning.

Phase 3 should use WCAG 2.2 thresholds as the compliance baseline and treat APCA as exploratory until standards stabilize.

---

## Evidence-backed Phase 3 profiles

Phase 3 ships five ability-oriented profiles:

```text
High Contrast Low Vision
Zoom / Reflow Friendly
Color Vision Safe
Glare Sensitive
Narrow Focus
```

Each profile must include:

```text
target users
visual problem
profile defaults
evidence references
guardrails
validation protocol
non-claims
```

---

## Profile 1 — High Contrast Low Vision

### Target users

- low vision users;
- users with reduced contrast sensitivity;
- aging vision users;
- users who can see but cannot read faint text reliably.

### Visual problem

Insufficient luminance contrast makes text and controls hard to distinguish.

### Evidence basis

WCAG 2.2 Contrast Minimum defines 4.5:1 contrast for normal text and 3:1 for large text. Its intent is to support users with moderately low vision or impaired contrast perception without requiring extra contrast-enhancing assistive technology.

Apple's sufficient contrast guidance similarly frames contrast as supporting users with reduced visual acuity, clarity, or contrast perception.

### Default direction

```text
fontSize: 26px
fontWeight: 600
lineHeight: 1.85
bodyContrast: prefer >= 7:1, minimum >= 4.5:1
largeTextContrast: minimum >= 3:1
uiControlContrast: minimum >= 3:1
links: always underlined
focusRing: enhanced
```

### Guardrails

- body text must not fall below WCAG AA contrast;
- critical reading text should target stronger contrast when possible;
- links cannot rely on color alone;
- focus indicators must be visible;
- disabled controls should not be confused with active controls.

### Non-claims

- does not restore vision;
- does not diagnose low vision;
- does not guarantee comfort for all low-vision users.

---

## Profile 2 — Zoom / Reflow Friendly

### Target users

- low vision users using browser zoom;
- users using OS magnification;
- users who need 200%–400% enlargement;
- users who lose reading position when horizontal scrolling is required.

### Visual problem

Enlarged content often causes horizontal scrolling, clipped controls, hidden content, or broken layouts.

### Evidence basis

WCAG Reflow requires content to remain available without two-dimensional scrolling at equivalent 320 CSS pixels width. W3C explains that 320 CSS pixels corresponds to a 1280px viewport zoomed to 400%.

The W3C Understanding Reflow document explains that enlargement helps character perception, while reflow helps tracking from line end to next line start.

### Default direction

```text
layout: single column
mainBodyHorizontalScroll: forbidden
minViewportSupport: 320 CSS px
zoomSupport: 200%, 300%, 400%
images: max-width: 100%
tables: scroll-contained or summarized
controls: collapsible / reachable
outline: collapsible
```

### Guardrails

- no horizontal body scroll for main text;
- no fixed-width reader chrome;
- no hidden controls at 400% zoom;
- table/map/chart exceptions must be localized and announced;
- all functionality remains reachable.

### Non-claims

- does not make every original website reflow perfectly;
- applies first to the Clarity reader surface.

---

## Profile 3 — Color Vision Safe

### Target users

- red/green color vision deficiency users;
- blue/yellow color vision deficiency users;
- low vision users with limited color discrimination;
- aging users whose color perception has changed;
- users viewing content in grayscale or poor lighting.

### Visual problem

Meaning is often conveyed only through color: red errors, green success, color-coded charts, active states, and required fields.

### Evidence basis

WCAG Use of Color says color must not be the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element.

W3C design guidance recommends additional indicators such as text labels or asterisks for required fields and labels for graphs.

### Default direction

```text
links: always underlined
status: color + text + icon
error: icon + label + border + text
success: icon + label + text
activeState: not color-only
charts: label/pattern-first
highlight: border/shape + background
```

### Guardrails

- no color-only error, warning, success, active, selected, required, or visited-state meaning;
- all links distinguishable without color;
- chart categories need labels or patterns;
- grayscale test should preserve meaning.

### Non-claims

- does not correct color blindness;
- does not guarantee all original-site graphics become accessible in MVP.

---

## Profile 4 — Glare Sensitive

### Target users

- users with glare sensitivity;
- users with light sensitivity;
- users who find pure white backgrounds painful;
- users for whom high-contrast black-on-white is too harsh;
- users who prefer soft dark or warm light modes.

### Visual problem

High luminance backgrounds, saturated highlights, flashing transitions, and harsh contrast can increase discomfort even when text technically meets contrast requirements.

### Evidence basis

NHS Digital Service Manual explains that its page background tint helps reduce overall page glare and cites a recommendation for dark text on a light, but not white, background.

RNIB colour and contrast guidance notes that preferences vary: some users prefer dark text on white or yellow, while users with glare-related conditions may prefer light text on dark backgrounds.

W3C design guidance also notes that some people cannot read bright colors or high luminance and need lower luminance.

### Default direction

```text
lightBackground: warm off-white / cream
softDarkBackground: near-black blue-gray
text: high contrast but not unnecessarily harsh
highlight: low saturation
motion: reduced
pureWhite: avoid by default in glare profile
flashing: forbidden
```

### Guardrails

- maintain at least WCAG AA text contrast;
- avoid bright saturated large areas;
- avoid pure white as the only background option;
- avoid flashing and aggressive transitions;
- allow user choice between warm light and soft dark.

### Non-claims

- does not treat photophobia or eye disease;
- does not guarantee medical comfort;
- provides lower-stimulation presentation only.

---

## Profile 5 — Narrow Focus

### Target users

- users who lose their place while reading;
- users with field-loss or tracking difficulty;
- low vision users who struggle moving from line end to line start;
- users who benefit from shorter line lengths and current-paragraph focus.

### Visual problem

Long lines, multiple columns, justified text, dense paragraphs, and weak current-position markers increase tracking cost.

### Evidence basis

APH Research-Based Large Print Guidelines recommend 18pt or larger body text for large print, discourage columns, and identify line-length and line-to-line transitions as important for low vision reading efficiency.

ACB Large Print Guidelines recommend 18pt body text, larger headings, left alignment, ragged right, and single-column layout.

WCAG Text Spacing emphasizes that line spacing helps tracking, which means following along lines and moving from line end to next line start.

### Default direction

```text
fontSize: 24–28px
lineHeight: 1.85–2.0
paragraphSpacing: 1.35–1.6
maxCharsPerLineChinese: 24–30
layout: single column
alignment: left / start aligned
currentParagraphHighlight: on
sectionMarker: visible
nextPreviousParagraphControls: available
```

### Guardrails

- no multi-column main text;
- no justified body text;
- no excessive line length;
- spacing changes must not clip content;
- current position must remain visible;
- avoid decorative emphasis that harms word shape recognition.

### Non-claims

- does not solve all field-loss conditions;
- does not replace magnification tools;
- provides a lower-tracking-cost reading layout.

---

## Why evidence is not enough

External guidelines define safe starting points. They do not determine a universal best profile.

User preferences vary significantly across conditions and individuals. Color, contrast, background, and spacing must remain adjustable.

Therefore:

```text
Default profile = evidence-backed hypothesis
Comfort Tuner = individual adaptation layer
User testing = calibration loop
```

---

## Required repo policy

Every Phase 3 profile must have:

```text
a documented evidence basis
a parameter registry entry
a guardrail set
a validation checklist
```

No new Phase 3 profile should be added as a theme-only preset.
