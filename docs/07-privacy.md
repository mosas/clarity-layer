# 07 — Privacy

## 7.1 Principles

1. **Local-first.** Profiles, site rules, reading positions, highlights,
   notes are stored in `chrome.storage.local` (or `localStorage` in the
   playground). Nothing leaves the device by default.
2. **Minimal permissions.** The extension requests `activeTab`,
   `scripting`, `storage`, `contextMenus`. Broad host access is
   `optional_host_permissions` and only granted per-user request.
3. **AI off by default.** The product is fully usable with rule-based
   intent only. The user must explicitly enable an LLM provider.
4. **Sensitive-site blocklist.** Banking, health, government, and known
   internal domains have AI disabled by default.
5. **Context minimization.** When AI is invoked, only relevant block(s)
   are sent — never the full page, never the profile history.

## 7.2 What we never do

- We do not run analytics on what users read.
- We do not upload page content for "improvement".
- We do not sell or share usage data.
