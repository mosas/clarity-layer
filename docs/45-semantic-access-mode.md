# 45 — Semantic Access Mode

## Purpose

Semantic Access Mode is the independent interaction mode for blind and screen-reader users.

It is not a sub-panel of Comfort Tuner.
It is not reader mode with audio added.
It is not a visual profile.

It is a semantic layer for understanding, navigating, and eventually completing web tasks non-visually.

---

## Core principle

```text
The user should understand the page before being asked to traverse it.
```

---

## Entry point

Reader UI should provide a clear entry:

```text
[舒适调节] [语义访问]
```

Accessible name:

```text
打开语义访问模式。用于通过键盘或读屏理解和导航页面。
```

Keyboard shortcut:

```text
Alt + Shift + A
```

Exact shortcut can change after testing, but the principle is stable:

> Entry cannot rely only on mouse or visual discovery.

---

## First output

On entry, the system should provide a page briefing.

Example:

```text
页面简报：
这是一个文章页面。
标题是《视觉疲劳与长文阅读》。
正文约 6 分钟。
共有 5 个章节。
已跳过导航、广告和推荐内容。
你可以使用：读目录、开始阅读、跳到下一节、重复当前段落。
```

---

## Interaction model

```text
Enter Semantic Access
→ Page Briefing
→ Non-Visual Outline
→ Structure-Aware Reading
→ Object Description
→ Form Briefing
→ Confirmation-first Task Assistance
```

---

## Initial command set

```text
help
briefing
outline
start reading
next paragraph
previous paragraph
repeat
where am I
jump to section <number>
describe image
describe table
stop
exit
```

Commands must be available by keyboard first. Voice can come later.

---

## Difference from TTS

TTS for visual fatigue means:

```text
I can see, but I want to rest my eyes.
```

Semantic Access means:

```text
I need to understand and navigate the page without relying on visual layout.
```

These are different jobs.

---

## Difference from screen readers

Do not claim to replace screen readers in early versions.

Position as:

```text
A semantic page understanding layer that works alongside existing assistive technology.
```

---

## Safety rules

- No CAPTCHA bypassing.
- No hidden form submission.
- No high-risk autonomous actions.
- No pretending to understand unparsed pages.
- No summarizing away critical information.
- Always support repeat, cancel, and help.

---

## MVP success criteria

A screen-reader user should be able to:

1. enter Semantic Access Mode;
2. hear what kind of page it is;
3. hear the title and main content summary;
4. hear the outline;
5. start reading main content;
6. move next/previous;
7. ask "where am I";
8. exit safely.

No task automation is required for the first version.
