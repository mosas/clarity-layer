# ADR 0004 — AI is a Profile Controller, not a content chatbot

**Status:** Accepted
**Date:** 2026-06-05

## Context

The obvious thing to do with an LLM in a reading app is "ask questions
about this article". Just Read and many others already do this. It is not
our differentiator and solves the wrong problem for our target users.

## Decision

In v1, the AI's primary job is to translate natural-language descriptions
of *how reading feels* into validated `ProfilePatch` objects. Content-facing
AI actions (explain block, simplify block, outline) are secondary and gated
behind explicit user actions.

## Consequences

- We avoid the most crowded part of the AI-reader space.
- Our AI surface is small, testable, inherently safer.
- The same controller later serves other ability axes (cognitive,
  language) by extending the intent vocabulary.
