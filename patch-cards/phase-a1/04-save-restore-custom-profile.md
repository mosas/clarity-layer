# Patch Card: Phase A1.4 — Save and Restore Custom Profile

## Read first

- AGENTS.md
- CONTRACTS.md
- docs/49-phase-a1-implementation-plan.md

## Goal

Allow the user to save their tuned profile locally and restore it on reload.

## Files allowed

- `packages/storage/src/profile-storage.ts`
- `packages/storage/src/index.ts`
- `packages/reader-app/src/state/profile.store.ts`
- `packages/reader-app/src/components/ComfortTuner.tsx`
- `packages/reader-app/src/state/reading-position.store.ts`
- `tests/storage/profile-storage.spec.ts`
- `tests/reader/profile-persistence.spec.tsx`

## Stable contracts

Do not change:

- `ReadingProfile`
- `ProfilePatch`
- built-in profile IDs
- core profile functions

## Requirements

- User can save current tuned profile as `my-reading-profile` or equivalent stable local ID.
- Saved profile is stored locally only.
- Reload restores saved profile.
- User can reset saved profile back to built-in preset.
- Reading position can be saved and restored for sample article/document ID.

## Privacy / local-first requirements

- No network calls.
- No account required.
- No cloud sync.
- No external analytics.
- Data stored locally with clear key namespace.

## UX requirements

Comfort Tuner must show clear actions:

```text
保存为我的阅读方式
恢复默认
完成
```

If save succeeds, show non-color-only feedback:

```text
已保存
```

## Forbidden

- No remote storage.
- No user account.
- No hidden telemetry.
- No saving raw article content unless already part of local reader flow and documented.

## Acceptance

```bash
pnpm test tests/storage/profile-storage.spec.ts
pnpm test tests/reader/profile-persistence.spec.tsx
pnpm --filter @clarity/storage build
pnpm --filter @clarity/reader-app build
```

Manual:

- Tune profile.
- Click save.
- Reload app.
- Confirm tuned profile is restored.
- Scroll article.
- Reload app.
- Confirm reading position is restored.

## Commit message

```bash
git commit -m "feat(reader): save and restore custom reading profile"
```
