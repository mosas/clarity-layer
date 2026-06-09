# Clarity Layer — Phase A1 Implementation Pack

This patch pack starts **Phase A1 — Personalized Reader + Comfort Tuner Foundation** after Phase 0 build stabilization.

Phase A1 is the first real product loop:

```text
open article
→ render clean reader surface
→ switch profile
→ open Comfort Tuner
→ live adjust reading comfort
→ save custom profile
→ restore reading position
```

## Why Phase A1 now

Do not jump to Phase A3 visual impairment profiles yet.

Phase A3 depends on a stable reader surface, profile system, CSS-variable rendering, and Comfort Tuner live preview. Phase A1 creates that foundation.

## Files added

```text
docs/49-phase-a1-implementation-plan.md

patch-cards/phase-a1/
  00-profile-system-baseline.md
  01-reader-surface-clean-rendering.md
  02-profile-switcher-real.md
  03-comfort-tuner-live-preview.md
  04-save-restore-custom-profile.md
  05-a1-green-acceptance.md
```

## How to apply

From the repo root:

```bash
unzip -o clarity-layer-phase-a1-implementation-pack.zip -d .
```

Then inspect:

```bash
git status
git diff --stat
```

Recommended commit:

```bash
git add docs/49-phase-a1-implementation-plan.md patch-cards/phase-a1

git commit -m "docs: add Phase A1 implementation plan and patch cards"
```

## How to execute

Execute patch cards in order.

Do not give the whole phase to a coding agent at once.

Recommended commit sequence:

```text
A1.0 profile system baseline
A1.1 clean reader rendering
A1.2 real profile switcher
A1.3 Comfort Tuner live preview
A1.4 save and restore custom profile
A1.5 green acceptance
```
