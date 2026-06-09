# 35 — Phase 5 Extension MVP

## Goal

Chrome / Edge load-unpacked extension works end-to-end:

```text
current webpage → content script extraction → background routing → reader tab
```

## Required behavior

- Manifest V3 builds.
- Default permissions remain minimal.
- Toolbar action injects content script by user action.
- Content script calls `extractArticle(document, location.href)`.
- Background service worker receives `EXTRACT_RESULT`.
- Reader tab opens.

## Permission rule

Do not add broad required permissions.

Allowed:

```json
"permissions": ["activeTab", "scripting", "storage", "contextMenus"]
```

Broad host access must remain optional.

## Non-goals

- auto-run on all sites
- domain-specific selectors
- cloud sync
- AI content analysis
- non-article task agent

## Acceptance

```bash
pnpm --filter @clarity/extension build
```

Manual:

1. Open Chrome `chrome://extensions`.
2. Enable Developer Mode.
3. Load unpacked: `packages/extension/dist`.
4. Open a simple article page.
5. Click the Clarity Layer toolbar button.
6. Confirm a reader tab opens.
