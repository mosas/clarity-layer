# 02 — Product Spec

Priorities: **P0 = MVP**, **P1 = v0.2–v0.3**, **P2 = Roadmap**.

## 2.1 Content extraction & semantic document

| ID    | Feature                                                                 | Pri |
|-------|-------------------------------------------------------------------------|-----|
| EX-01 | Readability.js-based article auto-extraction                            | P0  |
| EX-02 | HTML → Semantic Block AST                                               | P0  |
| EX-03 | Metadata extraction (title, author, time, site, language)               | P0  |
| EX-04 | User-driven selection mode                                              | P1  |
| EX-05 | User-driven deletion mode                                               | P1  |
| EX-06 | Site-specific extraction rules                                          | P1  |
| EX-07 | Embedded PDF / docs                                                     | P2  |
| EX-08 | Non-article pages (forms, e-commerce, SaaS)                             | P2  |

## 2.2 Reading Profile system

| ID    | Feature                                                                 | Pri |
|-------|-------------------------------------------------------------------------|-----|
| PR-01 | Profile schema                                                          | P0  |
| PR-02 | 4 built-in presets                                                      | P0  |
| PR-03 | Profile → CSS variable generator                                        | P0  |
| PR-04 | Language-aware line width (CJK vs Latin)                                | P0  |
| PR-05 | User custom profiles                                                    | P1  |
| PR-06 | Auto evening profile                                                    | P1  |
| PR-07 | Site-level profile override                                             | P1  |
| PR-08 | Dyslexia / Low-Vision / Cognitive profiles                              | P2  |
| PR-09 | Profile import/export                                                   | P2  |

## 2.3 Adaptive Reader View

| ID    | Feature                                          | Pri |
|-------|--------------------------------------------------|-----|
| RR-01 | New-tab Reader View renderer                     | P0  |
| RR-02 | Auto Outline / TOC                               | P0  |
| RR-03 | Current paragraph highlight                      | P0  |
| RR-04 | Reading position memory                          | P0  |
| RR-05 | Image controls                                   | P0  |
| RR-06 | Full-screen overlay                              | P1  |
| RR-07 | Reading progress / ETA                           | P1  |
| RR-08 | Highlights / snippets                            | P1  |
| RR-09 | Export to Markdown                               | P1  |
| RR-10 | Notes / annotations                              | P2  |

## 2.4 AI Profile Controller (core differentiator)

| ID    | Feature                                                  | Pri |
|-------|----------------------------------------------------------|-----|
| AI-01 | NL intent recognition                                    | P0  |
| AI-02 | Controlled ProfilePatch JSON output                      | P0  |
| AI-03 | Guardrails                                               | P0  |
| AI-04 | NL feedback                                              | P0  |
| AI-05 | Rule-based fallback                                      | P0  |
| AI-06 | Explain / simplify block                                 | P1  |
| AI-07 | Image alt generation                                     | P1  |
| AI-08 | Outline / argument extraction                            | P1  |
| AI-09 | Selection translation                                    | P1  |
| AI-10 | Implicit preference learning                             | P2  |
| AI-11 | Task navigation                                          | P2  |

## 2.5 Audio / Low-fatigue

| ID    | Feature                                                  | Pri |
|-------|----------------------------------------------------------|-----|
| AU-01 | Paragraph-level TTS                                      | P0  |
| AU-02 | Sync highlight + auto-scroll                             | P0  |
| AU-03 | Playback controls                                        | P0  |
| AU-04 | Eye-rest reminder (default 15 min)                       | P0  |
| AU-05 | Close-eyes listen mode                                   | P1  |
| AU-06 | Cloud high-quality TTS                                   | P2  |
| AU-07 | Mixed-language reading                                   | P2  |

## 2.6 Privacy & storage

| ID    | Feature                                                  | Pri |
|-------|----------------------------------------------------------|-----|
| PV-01 | Local-first storage                                      | P0  |
| PV-02 | Minimal permissions                                      | P0  |
| PV-03 | Sensitive-site AI disable                                | P0  |
| PV-04 | AI context minimization                                  | P1  |
| PV-05 | Optional E2EE sync                                       | P2  |
| PV-06 | Data export / delete                                     | P1  |

## 2.7 Extension shell

| ID     | Feature                                                 | Pri |
|--------|---------------------------------------------------------|-----|
| EXT-01 | Manifest V3                                             | P0  |
| EXT-02 | Chrome / Edge                                           | P0  |
| EXT-03 | Shortcut / context menu / toolbar                       | P0  |
| EXT-04 | Site allow/blocklist                                    | P1  |
| EXT-05 | Firefox                                                 | P1  |
| EXT-06 | Safari                                                  | P2  |
| EXT-07 | Auto-detect article pages                               | P1  |
| EXT-08 | i18n zh / en                                            | P1  |
