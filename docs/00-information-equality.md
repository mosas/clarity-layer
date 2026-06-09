# 00 — Information Equality / 信息平权

> **The vision of Clarity Layer is information equality.**
> **Clarity Layer 的愿景是信息平权。**

健全人和残障人士获取和利用信息的权力必须平等：
**有效率、有质量、有互动。**

The right to receive, process, and use information must be equal between
abled and disabled users — equal in **efficiency**, in **quality**, in
**participation**.

This is not accessibility. Not compliance. Not charity.
It is the default this era should already have had.

---

## 1. The three dimensions

### 1.1 Efficiency equality / 效率平权

> Completing the same information task must not cost a disabled user
> 3× or 10× the time it costs an abled user.

The product test is wall-clock time. A blind user finding a "login"
button. A motor-impaired user replying to an email. A presbyopic reader
finishing a long article. A deaf user catching the substance of a
six-person meeting. If the gap is hours instead of seconds, we have
failed.

### 1.2 Quality equality / 质量平权

> The information a disabled user receives must not be a stripped-down,
> simplified, or "good enough" version.

Same structure. Same nuance. Same emphasis. Same density. Same emotional
texture. A blind user listening to a chart must not be told "there is a
chart" — they must receive what the chart *means*, with the same
resolution a sighted reader gets at a glance.

### 1.3 Interaction equality / 互动平权

> A disabled user must be able to **respond, participate, and create** —
> not only consume.

There are four interaction layers. Abled users have all four by default.
Most of today's accessibility products stop at L1.

| Layer | Meaning | Today's default for disabled users |
|-------|---------|------------------------------------|
| L1 — Receive | Get the information at all | Partial |
| L2 — Respond | React with a like, reply, comment | Severely limited |
| L3 — Participate | Join conversations, meetings, collaboration | Mostly absent |
| L4 — Create | Produce content, express, influence others | Nearly invisible |

**Interaction equality is the work of restoring L2, L3, and L4.**

---

## 2. The North Star test

Every feature we ship must answer at least one of these honestly:

- Does this make **efficiency** more equal?
- Does this make **quality** more equal?
- Does this make **interaction** more equal?

If none of those, it does not belong in Clarity Layer — no matter how
elegant, how AI-native, or how easy to demo.

---

## 3. Why this is possible now (and was not before)

Decades of assistive technology have been blamed on lack of empathy.
The real bottleneck was capability. You cannot build "understand the
page + understand the user's intent + execute multi-step tasks" with
the tools of the 1990s.

Today we have:

- Large language models that read pages semantically, not visually.
- Multimodal models that accept speech, residual motion, and sign.
- Agents that execute tasks across applications.
- Local small models that protect privacy.
- Browser extensions that stand on the user's side, not the website's.
- Personal profiles that learn over time.

**For the first time, information equality is technically reachable.**
Not slightly better — categorically different.

That is the window. Clarity Layer is built inside it.

---

## 4. What we explicitly reject

- We reject the framing that calls disabled users "recipients of
  assistance" rather than users with tasks to finish.
- We reject the idea that the floor of "WCAG compliance" is a ceiling.
- We reject AI products that automate everything *except* the work that
  would actually equalize information access.
- We reject the design default that says: "The product is built for
  abled users; we'll bolt on an accessibility menu later."
- We reject the silent rule that disabled users' content must be
  labeled, simplified, or apologized for.

---

## 5. The first wedge, and why it is only the first

We begin with **long-form reading for visually fatigued, presbyopic,
and low-vision users**. Not because it is the most important — but
because it is verifiable, the pain is universal, and the technical core
(extraction → semantic AST → profile-driven render → NL → patch)
generalizes to every later use case:

- Page understanding for blind users.
- Task agents for motor-impaired users.
- Real-time multimodal translation for deaf and hard-of-hearing users.
- Cognitive simplification for users facing complex forms and systems.
- Creation tools that let any of the above produce work at parity with
  abled users.

The reader is chapter one. The book is information equality.
