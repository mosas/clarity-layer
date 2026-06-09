# 01 — Vision

## One sentence

> **Clarity Layer exists for information equality.**
> The right to receive, process, and use information must be equal
> between abled and disabled users — equal in efficiency, in quality,
> in participation.

See [`00-information-equality.md`](00-information-equality.md) for the
authoritative statement. This document expands it into a product vision.

---

## Why now

Three things are simultaneously true:

1. **The existing accessibility paradigm is exhausted.**
   The website-side accessibility widget — installed for compliance,
   defended in court, rejected by users — has reached the end of its
   credibility. Regulators and disabled communities have stopped
   pretending it works.

2. **Mainstream design has not caught up with the people using it.**
   Web typography defaults assume perfect vision, unlimited attention,
   stable lighting, and youth. Most of the population now violates at
   least one of those assumptions.

3. **AI has changed what is possible.**
   For the first time, software can understand a page semantically,
   translate a fuzzy human description into a configuration change,
   and execute multi-step tasks on the user's behalf. Tools that
   previously had to push the burden back to the user can now absorb it.

This is the window where information equality becomes buildable.

---

## What we are building

A **user-owned layer** that sits between the user and the web. It is
not a website feature. It is not a compliance tool. It is the user's
own runtime — portable across every site, learnable over time, defended
by guardrails, controlled by natural language.

The first chapter is reading. The book is wider.

### Chapter 1 · Reading (now)

A new-tab reader powered by:

- A semantic block AST instead of mutated DOM.
- Four named reading profiles instead of a settings panel.
- An AI **Profile Controller** that translates "字大一点" / "background
  is too harsh" / "my eyes are tired" into validated `ProfilePatch`
  objects — never CSS, never DOM mutations.
- Paragraph-level TTS, eye-rest reminders, and a listen-along mode for
  when the eyes need to leave the screen.

This serves the largest underserved group first: people whose vision is
changing — presbyopia, visual fatigue, low vision — and serious
long-form readers everywhere.

### Chapter 2 · Page understanding (next)

An AI screen agent for blind and low-vision users that does not read
the DOM — it explains the page. "This is a hospital appointment form,
step 2 of 4. You need to pick a department and a time. The 'next'
button is at the bottom right." Information delivered the way a sighted
user receives it at a glance, not the way a screen reader currently
recites it character by character.

### Chapter 3 · Task agents (after)

For motor-impaired users: a system where intent ("politely decline,
mention next quarter") is the input, and key/mouse simulation is no
longer required. The user stops emulating an abled person's input
channels. The agent translates intent into action.

### Chapter 4 · Real-time multimodal participation (after)

For deaf and hard-of-hearing users: real-time, role-aware, emotion-aware
meeting and conversation surfaces. Not lagging captions. Sign-language
input. Visible turn-taking cues. The ability to interrupt and be heard.

### Chapter 5 · Creation at parity (long term)

Tools that let any disabled user produce work — articles, decks,
videos, designs, code — at the same quality and speed as abled
colleagues. So their visibility in the world is no longer rationed by
the cost of input.

---

## The five-year picture

By 2031, Clarity Layer should be:

- The most trusted user-side information-equality runtime, across
  Chrome, Edge, Firefox, and Safari.
- Operating on a single semantic document model that serves vision,
  hearing, motor, cognitive, and language needs through one architecture.
- A profile system rich enough that ophthalmologists, occupational
  therapists, educators, and senior-care services can ship their own
  profiles to their users.
- A replacement for the legacy overlay-widget paradigm — not because we
  out-marketed it, but because users started bringing their own layer
  and stopped needing the website to provide one.

---

## What we will not become

- We will not become a compliance vendor.
- We will not become a content chatbot.
- We will not become a reader-mode skin.
- We will not become a venture-funded growth machine that monetizes
  attention.
- We will not become a product that classifies disabled users as a
  market segment to be "served" — they are users with tasks, judgment,
  ambition, and voice.

---

## The promise

Every feature, every commit, every PR will be measured against one
question, written at the top of every roadmap review:

> **Does this make information access more equal — in efficiency,
> in quality, or in participation?**

If the answer is no, it does not ship.
