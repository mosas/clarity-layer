# ADR 0002 — Render in a new tab, not by mutating the original page

**Status:** Accepted
**Date:** 2026-06-05

## Context

Reader-mode extensions can either (a) rewrite the original page DOM in
place or (b) open a separate reader view. In-place mutation fights every
site's CSS, breaks SPA navigation, and produces unpredictable accessibility
behavior.

## Decision

Render in a **new tab** powered by `@clarity/reader-app`. The original page
is left untouched.

## Consequences

- Style isolation: we control 100% of the visual layer.
- Easier to ship custom audio, eye-rest overlay, AI chat bar.
- Reading position is per-document and can be restored deterministically.
- An optional in-place overlay mode may come later for short snippets.
