# ADR 0003 — Profile-first, not setting-first

**Status:** Accepted
**Date:** 2026-06-05

## Context

Existing reader-mode tools expose individual settings: font size, line
height, content width, theme, custom CSS. This pushes cognitive load onto
the user least able to absorb it.

## Decision

The first-class concept is **`ReadingProfile`** — a named, complete bundle
of typography, layout, colors, accessibility, audio, and behavior settings.
Users pick *states* ("evening", "tired", "large print") rather than tweaking
parameters.

## Consequences

- The product feels like an assistant, not a control panel.
- AI has a stable, validated target (ProfilePatch) instead of CSS.
- Community / clinician-authored profiles become possible later.
