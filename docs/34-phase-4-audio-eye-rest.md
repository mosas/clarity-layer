# 34 — Phase 4 Audio + Eye Rest

## Goal

Deliver the low-fatigue reading loop:

- paragraph-level TTS
- current block sync
- skip / pause controls
- soft eye-rest overlay

## Required behavior

- `TTSQueue` skips code and tables.
- `TTSQueue` emits `blockChange`.
- `ReaderView` highlights the current block.
- `EyeRestTimer` triggers after profile-defined interval.
- `EyeRestOverlay` can be dismissed.

## Non-goals

- cloud TTS
- voice marketplace
- perfect mixed-language prosody
- audio persistence across tabs

## Acceptance

```bash
pnpm --filter @clarity/audio build
pnpm --filter @clarity/reader-app build
```

Manual:

1. Switch to `Low Fatigue Audio-Assisted`.
2. Confirm audio controls appear.
3. Click `朗读`.
4. Confirm current block highlight moves.
5. Confirm eye-rest overlay can appear and dismiss.
