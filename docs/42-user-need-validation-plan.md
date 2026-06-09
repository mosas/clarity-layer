# 42 — User Need Validation Plan

## Purpose

This plan defines how to validate the roadmap before committing major engineering work.

We should not rely only on standards and forum posts. They prove that the problems exist; they do not prove that our solution is the right one.

---

## Research questions

### Phase 1 — Normal reader

1. Do users prefer Clarity's rendered article to the original page?
2. Which profile feels best for long-form reading?
3. Do users understand profile cards without parameter explanations?
4. Do users want natural-language adjustment or manual controls?

### Phase 2 — Aging / fatigue / presbyopia

1. Which parameters matter most: font size, weight, line height, background, line width, audio?
2. Do users identify with "eye fatigue" language?
3. Does TTS reduce fatigue or feel intrusive?
4. Does eye-rest reminder help or annoy?

### Phase 3 — Visual impairment profiles

1. Which visual profiles are actually distinct?
2. Do low vision users prefer high contrast, large print, or reflow-first?
3. Do color vision deficiency users need global color transformation, or only semantic redundancy?
4. Which profile names feel respectful and understandable?

### Phase 4 — Non-visual reading

1. Does page briefing reduce exploration time?
2. Is semantic outline more useful than raw screen-reader traversal?
3. What commands do users naturally ask?
4. What should never be summarized away?

### Phase 5 — Non-visual interaction

1. Which low-risk tasks are acceptable for first automation?
2. How much confirmation is enough?
3. What information must be read back before submit?
4. Where do users want human control vs agent help?

---

## Validation methods

### 1. Desk research

Use public sources:

- surveys
- standards
- research papers
- product reviews
- community discussions

Output:

```text
docs/40-user-evidence-report.md
docs/43-roadmap-evidence-matrix.md
```

### 2. Prototype testing

Use the local playground.

Test with:

- 5 normal long-form readers
- 5 users aged 40–60 with eye fatigue or presbyopia
- 3 low vision users
- 3 color vision deficiency users
- 3 screen-reader users

### 3. Task-based usability tests

Ask users to complete tasks:

```text
Open article
Switch profile
Make text larger using natural language
Start read-aloud
Find section 2
Resume from previous position
Understand a simple form
```

For non-visual users:

```text
Ask what page this is
Ask for outline
Jump to a section
Repeat current paragraph
Ask what fields are required
Confirm a low-risk form submission mock
```

### 4. Metrics

#### Efficiency

- time to start reading
- time to find a section
- time to adjust profile
- time to understand form requirements

#### Quality

- comprehension of article structure
- perceived comfort
- perceived confidence
- error rate

#### Interaction

- number of successful commands
- ability to reply/save/highlight
- ability to complete a mock task
- perceived control and trust

---

## Interview prompts

### Normal reader / fatigue user

```text
Tell me what usually makes online articles hard to read.
What do you normally change first: font size, background, zoom, dark mode, or something else?
When do you stop reading because your eyes are tired?
What would you say to a tool if it could adjust the page for you?
```

### Low vision user

```text
What makes a page unusable even if you can technically see it?
Do you rely on browser zoom? What breaks when you zoom?
What contrast or color settings do you prefer?
How do you keep track of where you are on a page?
```

### Color vision deficiency user

```text
Where do websites rely too much on color?
What kinds of status indicators are confusing?
Do you prefer color transformation, labels/icons, or both?
What would make charts and forms easier?
```

### Screen-reader user

```text
How do you first understand a new page?
What makes you abandon a page?
Which is more useful: page summary, heading outline, or direct reading?
What commands would you naturally say or type?
```

### Task interaction user

```text
What online tasks are hardest to complete independently?
What information do you need before submitting a form?
When would you trust an agent to act, and when would you not?
How should the system confirm actions?
```

---

## Decision gates

### Gate A — Before Phase 1

Need:

- 5/8 users prefer Clarity rendered article over original page.

### Gate B — Before Phase 2

Need:

- 5 aging/fatigue users report meaningful comfort improvement.
- At least 3 use natural-language adjustment successfully.

### Gate C — Before Phase 3

Need:

- Validate at least 2 specialized visual profiles with target users.

### Gate D — Before Phase 4

Need:

- 3 screen-reader users confirm page briefing + outline is useful.

### Gate E — Before Phase 5

Need:

- Users accept confirmation-first task assistance for low-risk forms.
- No high-risk automated submission without explicit confirmation.
