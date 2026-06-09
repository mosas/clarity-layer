# Clarity Layer

> **Information should be equal.**
> **健全人和残障人士获取和利用信息的权力必须平等——有效率、有质量、有互动。**
>
> Clarity Layer is built for **information equality**.
> The right to receive, process, and use information must be equal
> between abled and disabled users.
>
> The first chapter is reading. The book is wider.
> See [`docs/00-information-equality.md`](docs/00-information-equality.md)
> for the authoritative vision.

---

> **Accessibility should belong to the user, not the website.**
> **无障碍能力应属于用户，而不是网站。**

Clarity Layer is a **user-owned AI accessibility browser layer**. Its first
wedge is personalized **low-fatigue long-form reading** for visual fatigue,
presbyopia (40+), and low-vision users. Its long-term goal is to replace
outdated, website-side accessibility widgets with a cross-site, learnable,
AI-driven browsing layer that the user actually owns — and, beyond reading,
to redesign how disabled users interact with information altogether.

## Why this project

- Traditional accessibility widgets are installed by websites for compliance,
  not for the user.
- They expose menu-style toggles, can't understand page structure or user
  intent, and don't follow the user across sites.
- We're building the inverse: a personal AI layer that turns any article
  into the user's own reading environment, controlled by natural language
  ("make the font a bit bigger", "the background is too harsh", "my eyes
  are tired").

## Repo layout

```
clarity-layer/
├── docs/                       Vision, spec, architecture, ADRs
│   ├── 00-information-equality.md   ★ North star
│   ├── 01-vision.md
│   └── ...
├── packages/
│   ├── core/                   Pure TS: schema, AST, profile, guardrails
│   ├── extractor/              Readability-based article extraction
│   ├── ai-controller/          NL → ProfilePatch (rule-based + LLM)
│   ├── audio/                  TTS queue, eye-rest mode
│   ├── storage/                chrome.storage / localStorage wrappers
│   ├── reader-app/             React reader (new-tab adaptive view)
│   ├── extension/              MV3 extension shell
│   └── shared-ui/              Shared UI primitives
├── apps/
│   └── playground/             Local sample-article harness
├── tests/                      vitest + Playwright skeletons
└── scripts/                    Build / packaging scripts
```

## Quick start

```bash
pnpm install
pnpm dev:reader        # iterate on reader UX without the extension
pnpm dev:extension     # build the MV3 extension
pnpm test
```

Load `packages/extension/dist` as an unpacked extension in Chrome / Edge.

## Docs

Start with [`docs/00-information-equality.md`](docs/00-information-equality.md)
— the project's north star — then [`docs/01-vision.md`](docs/01-vision.md)
and [`docs/03-architecture.md`](docs/03-architecture.md).

ADRs live in [`docs/adr/`](docs/adr).

## License

MIT — see [LICENSE](LICENSE).
