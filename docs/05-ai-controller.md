# 05 — AI Profile Controller

The AI Controller is the product's core differentiator: it is **not** a
content chatbot. It is a translator from fuzzy human descriptions of *how
reading feels* into concrete configuration changes.

## 5.1 Contract

```
NL input  →  intent  →  ProfilePatch  →  guardrails  →  apply  →  NL feedback
```

## 5.2 Two-stage strategy

1. **Rule-based first.** Curated Chinese & English phrases map directly to
   intents. Works offline, zero LLM cost, always usable.

   - "字大一点" / "bigger font"      → `increase_font_size`
   - "背景太刺眼" / "too bright"     → `reduce_glare`
   - "行距宽一点"                    → `increase_line_height`
   - "眼睛累了" / "tired"            → `low_fatigue_mode`
   - "晚上" / "night mode"           → `switch_to_evening`
   - "朗读" / "read aloud"           → `enable_audio`

2. **LLM fallback** for ambiguous input. The system prompt forces JSON-only
   output. No prose, no DOM instructions, no CSS.

## 5.3 Example

User: "我现在眼睛累了，想读得轻松一点"

```json
{
  "intent": "low_fatigue_mode",
  "patch": {
    "typography": { "fontSize": 24, "lineHeight": 1.85 },
    "layout":     { "maxCharsPerLineChinese": 30 },
    "colors":     { "background": "#F7F1E6", "text": "#242424" },
    "audio":      { "enabled": true },
    "behavior":   { "breakReminderMinutes": 15 }
  },
  "explanation": "已切换到低疲劳模式：字号 22→24，行距 1.7→1.85，正文宽度收窄到 30 个汉字一行，并显示朗读按钮。"
}
```

## 5.4 Why not let the LLM write CSS

- CSS lets the model break layout or bypass visual-comfort guardrails.
- A typed `ProfilePatch` is testable, diffable, undoable, replayable.
- Users get a stable mental model: *the profile is mine; AI just edits it.*
