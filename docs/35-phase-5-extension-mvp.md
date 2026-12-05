# 35 — Phase 5 Extension MVP

## Goal

Chrome / Edge load-unpacked extension works end-to-end:

```text
current webpage → content script extraction → background routing → reader tab
```

## Required behavior

- Manifest V3 builds.
- Default permissions remain minimal.
- Popup 「打开阅读器」, context menu, and Alt+R inject the content script by user action
  (do not rely on `action.onClicked` while `default_popup` is set).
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
3. Load unpacked: `packages/extension/dist` (built by `pnpm build:extension`).
4. Open a simple article page.
5. Click the Clarity Layer toolbar icon → 「打开阅读器」
   (or right-click the page / press Alt+R).
6. Confirm a reader tab opens with title and paragraphs; the original page is unchanged.
7. On a restricted page (`chrome://…`, PDF, Web Store), confirm a Chinese error — not a blank reader.
