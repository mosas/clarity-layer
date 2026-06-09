# 06 — Guardrails

Every `ProfilePatch` is validated before being applied. Guardrails are pure
functions over `ReadingProfile` and live in
[`packages/core/src/guardrails`](../packages/core/src/guardrails).

## 6.1 Numeric limits

```ts
PROFILE_LIMITS = {
  fontSize:                { min: 16, max: 36 },
  fontWeight:              { min: 300, max: 700 },
  lineHeight:              { min: 1.4, max: 2.1 },
  paragraphSpacing:        { min: 0.6, max: 1.6 },
  maxCharsPerLineChinese:  { min: 20, max: 40 },
  maxCharsPerLineEnglish:  { min: 50, max: 80 },
  contrastRatio:           { min: 4.5 },
  ttsRate:                 { min: 0.7, max: 1.5 },
  breakReminderMinutes:    { min: 5,   max: 60 },
}
```

## 6.2 Contrast

Computed with the WCAG 2.x relative-luminance formula. Any patch that would
drop background/text contrast below 4.5:1 is rejected or auto-corrected.

## 6.3 "Don't rewrite everything"

A single patch may modify at most N fields (default 8). This prevents the
LLM from silently overwriting the whole profile under the guise of "making
it nicer".
