# ADR 0001 — Use Mozilla Readability for extraction

**Status:** Accepted
**Date:** 2026-06-05

## Context

We need to turn arbitrary article pages into a clean semantic document.
Building a competitive extractor from scratch is months of work and produces
no product differentiation.

## Decision

Use [`@mozilla/readability`](https://github.com/mozilla/readability) inside
`@clarity/extractor` as the auto-selection engine. Wrap its output in our
own `ReadingDocument` so downstream layers don't depend on Readability's
internal shape.

## Consequences

- Cheap, reliable baseline on the long tail of article pages.
- Our differentiator stays where it should be: profile + AI controller +
  audio + UX.
- We isolate Readability behind an adapter and can swap or augment it later.
