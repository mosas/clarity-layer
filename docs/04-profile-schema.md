# 04 — Profile Schema

The `ReadingProfile` is the single source of truth for how a page should be
rendered for a given user in a given state. AI adjustments are expressed as a
`ProfilePatch` — a partial, validated, explainable diff.

See [`packages/core/src/profile/schema.ts`](../packages/core/src/profile/schema.ts).

## 4.1 Top level

```ts
interface ReadingProfile {
  id: string
  name: string
  builtIn: boolean
  language: 'auto' | 'zh' | 'en' | 'mixed'
  typography: { ... }
  layout: { ... }
  colors: { ... }
  accessibility: { ... }
  audio: { ... }
  behavior: { ... }
}
```

## 4.2 Built-in presets

| Preset                       | When to use                          |
|------------------------------|--------------------------------------|
| `day-comfort`                | Daytime default                      |
| `evening-soft-dark`          | Low light, evening                   |
| `middle-age-large-print`     | 40+ presbyopia, longer sessions      |
| `low-fatigue-audio-assisted` | Eyes tired, listen-along             |

Each preset is a complete `ReadingProfile`, not a theme overlay.

## 4.3 Patch

```ts
interface ProfilePatch {
  intent: string                 // e.g. 'increase_font_size'
  patch: DeepPartial<ReadingProfile>
  explanation: string            // natural-language summary
}
```

Patches are **always** validated by `validatePatch()` before being applied.
