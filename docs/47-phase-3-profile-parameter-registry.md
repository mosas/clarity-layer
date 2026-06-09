# 47 — Phase 3 Profile Parameter Registry

## Purpose

This document defines the default parameter registry for Phase 3 visual profiles.

These values are not final medical or universal truths. They are evidence-backed starting points that must remain adjustable through Comfort Tuner and validated with users.

---

## Registry schema

Each profile entry should include:

```yaml
id: string
name: string
target_users: string[]
visual_problem: string
evidence_refs: string[]
default_parameters: object
guardrails: object
validation_checks: string[]
non_claims: string[]
```

---

## Profile: High Contrast Low Vision

```yaml
id: high-contrast-low-vision
name: High Contrast Low Vision
target_users:
  - low vision
  - reduced contrast sensitivity
  - aging vision
  - users who cannot read faint text reliably
visual_problem: Insufficient luminance contrast makes text and controls difficult to distinguish.
evidence_refs:
  - W3C WCAG 2.2 SC 1.4.3 Contrast Minimum
  - W3C WCAG 2.2 SC 1.4.11 Non-text Contrast
  - W3C Low Vision Requirements
  - Apple Sufficient Contrast evaluation criteria
default_parameters:
  fontSizePx: 26
  fontWeight: 600
  lineHeight: 1.85
  paragraphSpacing: 1.35
  backgroundLight: '#FFFFFF'
  textLight: '#000000'
  backgroundDark: '#000000'
  textDark: '#FFFFFF'
  linkUnderline: true
  focusRingPx: 3
  largeControls: true
guardrails:
  minBodyContrast: 4.5
  preferredBodyContrast: 7.0
  minLargeTextContrast: 3.0
  minUiControlContrast: 3.0
  noColorOnlyLinks: true
  focusVisible: true
validation_checks:
  - contrast-token-test
  - focus-ring-contrast-test
  - keyboard-focus-visible-test
  - low-vision-user-test
non_claims:
  - does not diagnose low vision
  - does not restore vision
  - does not guarantee comfort for all users
```

---

## Profile: Zoom / Reflow Friendly

```yaml
id: zoom-reflow-friendly
name: Zoom / Reflow Friendly
target_users:
  - low vision users using browser zoom
  - users using magnification
  - users who need 200 to 400 percent zoom
visual_problem: Enlarged content can require horizontal scrolling or lose functionality.
evidence_refs:
  - W3C WCAG 2.2 SC 1.4.10 Reflow
  - W3C Understanding Reflow
default_parameters:
  layout: single-column
  maxWidth: fluid
  minViewportCssPx: 320
  supportedZoomLevels:
    - 200
    - 300
    - 400
  mainBodyHorizontalScroll: false
  imagesMaxWidthPercent: 100
  tablesMode: scroll-contained-or-summary
  controlsMode: collapsible-reachable
guardrails:
  noHorizontalBodyScroll: true
  noFixedWidthReaderChrome: true
  controlsReachableAt400Zoom: true
  contentNotClipped: true
  localizedTwoDimensionalExceptions: true
validation_checks:
  - viewport-320px-test
  - browser-zoom-200-test
  - browser-zoom-300-test
  - browser-zoom-400-test
  - no-horizontal-body-scroll-test
  - controls-reachable-test
non_claims:
  - does not guarantee original-site reflow outside reader surface
  - does not remove all table complexity
```

---

## Profile: Color Vision Safe

```yaml
id: color-vision-safe
name: Color Vision Safe
target_users:
  - red green color vision deficiency
  - blue yellow color vision deficiency
  - color discrimination difficulty
  - grayscale or poor lighting users
visual_problem: Meaning can be trapped in color-only signals.
evidence_refs:
  - W3C WCAG 2.2 SC 1.4.1 Use of Color
  - W3C Designing for Web Accessibility Tips
  - Harvard Digital Accessibility Color Guidance
default_parameters:
  linksUnderlineAlways: true
  statusUsesText: true
  statusUsesIcon: true
  statusUsesColor: true
  errorUsesText: true
  errorUsesIcon: true
  errorUsesBorder: true
  successUsesText: true
  successUsesIcon: true
  activeStateNotColorOnly: true
  chartPatternSupport: future
guardrails:
  noColorOnlyMeaning: true
  noColorOnlyError: true
  noColorOnlySuccess: true
  noColorOnlyRequired: true
  noColorOnlySelected: true
  grayscaleMeaningPreserved: true
validation_checks:
  - grayscale-meaning-test
  - link-distinguishable-test
  - status-label-test
  - form-error-non-color-test
  - color-vision-simulator-review
non_claims:
  - does not correct color blindness
  - does not guarantee all third-party images or charts are accessible in MVP
```

---

## Profile: Glare Sensitive

```yaml
id: glare-sensitive
name: Glare Sensitive
target_users:
  - glare sensitive users
  - light sensitive users
  - users who find pure white painful
  - users who need softer luminance
visual_problem: High luminance backgrounds, saturated colors, and flashing transitions can cause discomfort.
evidence_refs:
  - RNIB Colour and Contrast for People with Sight Loss
  - NHS Digital Service Manual Colour Guidance
  - W3C Designing for Web Accessibility Tips
default_parameters:
  lightBackground: '#F7F3EA'
  lightBackgroundAlt: '#F4EBDD'
  lightText: '#1F2328'
  darkBackground: '#11161C'
  darkText: '#E8E2D6'
  highlightSaturation: low
  motionReduced: true
  pureWhiteAvoided: true
  flashingForbidden: true
guardrails:
  minBodyContrast: 4.5
  noBrightSaturatedLargeAreas: true
  noFlashing: true
  noAggressiveTransitions: true
  userCanSwitchWarmLightSoftDark: true
validation_checks:
  - contrast-token-test
  - reduced-motion-test
  - no-flashing-test
  - glare-sensitive-user-review
non_claims:
  - does not treat photophobia
  - does not guarantee medical comfort
  - does not diagnose eye conditions
```

---

## Profile: Narrow Focus

```yaml
id: narrow-focus
name: Narrow Focus
target_users:
  - users who lose reading position
  - users with field-loss or tracking difficulty
  - low vision users who struggle with long lines
visual_problem: Long lines, dense paragraphs, multiple columns, and weak current-position cues increase tracking cost.
evidence_refs:
  - APH Research-Based Large Print Guidelines
  - American Council of the Blind Large Print Guidelines
  - W3C WCAG 2.2 SC 1.4.12 Text Spacing
default_parameters:
  fontSizePx: 24
  fontWeight: 500
  lineHeight: 1.9
  paragraphSpacing: 1.45
  maxCharsPerLineChinese: 28
  maxWidthPx: 580
  layout: single-column
  textAlign: start
  raggedRight: true
  currentParagraphHighlight: true
  sectionMarkerVisible: true
  paragraphNavigationControls: true
guardrails:
  noMultiColumnMainText: true
  noJustifiedBodyText: true
  maxCharsPerLineChinese: 30
  contentNotClippedWithSpacing: true
  currentPositionVisible: true
validation_checks:
  - line-width-token-test
  - text-spacing-no-clipping-test
  - current-paragraph-visible-test
  - zoom-reflow-compatible-test
  - user-tracking-test
non_claims:
  - does not solve all field-loss conditions
  - does not replace magnification tools
```

---

## Implementation guidance

The registry should eventually be represented in code as typed data, not scattered constants.

Recommended future location:

```text
packages/core/src/profile/phase3-presets.ts
packages/core/src/profile/profile-evidence.ts
```

But do not implement until the patch cards are executed.

---

## Versioning

Each Phase 3 profile should have a version:

```text
profileVersion: 0.1.0
```

When user testing changes defaults, bump the profile version and add a short change note.
