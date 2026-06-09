# 48 — Phase 3 Validation Protocol

## Purpose

This document defines how Phase 3 visual profiles are validated before being treated as stable product features.

Phase 3 profiles are evidence-backed starting points, but they must be tested.

---

## Validation layers

```text
Layer 1 — Automated token and guardrail tests
Layer 2 — Layout and zoom tests
Layer 3 — Assistive and accessibility tool checks
Layer 4 — Target-user usability tests
Layer 5 — Regression tracking over time
```

---

## Layer 1 — Automated token and guardrail tests

### Contrast tests

For each profile:

- body text vs background;
- heading vs background;
- link vs background;
- focus ring vs surrounding color;
- button text vs button background;
- selected/current state vs surrounding color.

Minimum thresholds:

```text
body text: >= 4.5:1
large text: >= 3:1
critical high-contrast body text: prefer >= 7:1
UI control visual boundaries: >= 3:1
```

### Color-only meaning tests

For `Color Vision Safe`:

- links distinguishable without color;
- errors include text/icon/border;
- success includes text/icon;
- selected/current includes non-color state;
- required fields not color-only.

### Text spacing tests

For all Phase 3 profiles:

Apply:

```text
line-height: 1.5
paragraph spacing: 2em
letter spacing: 0.12em
word spacing: 0.16em
```

Expected:

- no clipping;
- no hidden text;
- no overlapping controls;
- no loss of functionality.

---

## Layer 2 — Layout and zoom tests

### Reflow test matrix

Test reader surface at:

```text
viewport width: 320 CSS px
browser zoom: 200%, 300%, 400%
```

Expected:

- no horizontal body scroll for main text;
- article remains readable in one column;
- controls remain reachable;
- outline does not block content;
- images do not overflow;
- tables are contained or summarized.

---

## Layer 3 — Accessibility tool checks

Recommended tools:

- browser devtools accessibility tree;
- axe or equivalent automated accessibility checker;
- WebAIM contrast checker or equivalent;
- grayscale mode review;
- color vision simulator review;
- keyboard-only traversal.

Expected:

- no critical contrast failures in reader chrome;
- no missing accessible names for controls;
- no keyboard traps;
- focus order is logical;
- visible focus indicator exists.

---

## Layer 4 — Target-user usability tests

### Minimum participant set before stable release

```text
3 low vision users
3 users who regularly zoom or magnify content
3 users with color vision deficiency
3 glare-sensitive or screen-sensitive users
3 users who report tracking / losing-place issues
```

A participant can belong to more than one category, but profile-specific feedback must be recorded separately.

### Tasks

#### High Contrast Low Vision

```text
Open article
Switch to High Contrast Low Vision
Read first two paragraphs
Find current section
Use link or focusable control
Report readability and effort
```

#### Zoom / Reflow Friendly

```text
Open article
Set browser zoom to 300% and 400%
Read article without horizontal body scroll
Open controls
Return to previous paragraph
```

#### Color Vision Safe

```text
Identify links
Identify active/current section
Identify warning/error/success examples
Review chart/status mock if available
Use grayscale mode and confirm meaning remains clear
```

#### Glare Sensitive

```text
Switch warm light / soft dark
Read for 3–5 minutes
Report glare, brightness comfort, and contrast comfort
Adjust background softness in Comfort Tuner
```

#### Narrow Focus

```text
Read paragraphs with current highlight
Move next/previous paragraph
Find start of next line/paragraph
Report whether position is easier to maintain
```

---

## Layer 5 — Regression tracking

For each profile release, record:

```text
profile id
profile version
default parameter changes
reason for change
evidence source
user test summary
known tradeoffs
```

---

## Stability criteria

A Phase 3 profile can be called stable when:

- automated guardrail tests pass;
- reflow tests pass;
- no critical accessibility checker issue remains in reader chrome;
- at least 3 target users validate the profile's core value;
- known tradeoffs are documented;
- non-claims are present in docs.

---

## Non-claims required for all Phase 3 profiles

Every Phase 3 profile must avoid medical claims.

Do not say:

```text
cures eye strain
fixes low vision
corrects color blindness
prevents vision loss
works for all users with glaucoma / macular degeneration / cataracts
```

Allowed:

```text
provides a high-contrast reading starting point
reduces reliance on color-only meaning
supports zoom-friendly reading layout
offers lower-glare visual presentation
helps reduce tracking burden for some readers
```

---

## Required outputs from validation

After validation, create:

```text
docs/research/phase-3-profile-validation-summary.md
```

Include:

- participant categories;
- tasks completed;
- observed failures;
- parameter changes;
- evidence gaps;
- recommendations for next version.
