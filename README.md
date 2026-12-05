# Clarity Layer

A browser extension for a reading experience that belongs to you.

Long web pages are built for one pair of eyes. Clarity Layer is for people in midlife whose eyes tire easily, and for people with visual impairments who need the page to meet their sight. It lifts an article into a personal reader: type, spacing, color, and line length follow a reading style you can tune and keep. When looking is enough, the same article continues as speech, so listening picks up where the eyes leave off.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D20-339933)](package.json)

**0.1.0** is an early public release of the source. The reader runs on your machine. A Chrome Web Store listing is still ahead.

## Who it is for

- People in midlife who get visual fatigue, presbyopia, or eye strain from long articles.
- People with low vision and other visual impairments who need larger type, heavier weight, calmer color, shorter lines, or a way to keep going by ear.
- Developers who want to extend reading styles, the reader, or on-device speech.

Clarity Layer changes how a page is presented. Diagnosis and treatment of a vision condition stay with a clinician.

## What you can do

The product is a [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/intro/) extension for Chromium browsers (Chrome and Edge). It opens the article you are reading in its own reader, and leaves the original site untouched.

Inside the reader:

- The article is one calm column: title, paragraphs, quotes, lists, images, code, tables, and an outline. Chinese and English each get a line length that fits the script.
- Four built-in reading styles cover daytime, evening, large print, and listening.
- A comfort tuner changes the page while you look at it.
- You can save the result on this device as your own reading style. The saved name in the interface is **我的阅读方式**. It then appears in the style list, and you can switch to a built-in style and back without losing that saved snapshot.
- Coming back to the same article returns you to the block you were reading.
- Styles with listening show speak, pause, and next-paragraph controls. Speech uses the browser’s own voice. The paragraph being read stays marked, so looking and listening stay on one article.

## Reading styles

| Style | What it is for |
| --- | --- |
| Day Comfort / 白天舒适 | Warm paper (`#F7F3EA`), 21px type, a comfortable line for a long daytime read. Listening is off. |
| Evening Soft Dark / 夜间柔暗 | Soft dark background (`#121417`) and warm text (`#E6E0D6`) for night reading, with reduced motion. Listening is off. |
| Middle-Age Large Print / 中年大字 | Larger, heavier type (28px), looser lines, a shorter measure, stronger contrast, large controls, and listening. |
| Low Fatigue Audio-Assisted / 低疲劳听读 | A calmer page (23px, wider spacing, shorter lines) with slightly slower speech, so you can hand the article to your ears. |

Start from any style, then tune it. The tuned style can be saved and restored on this device. If you are still on Day Comfort, that remains the default.

## Comfort tuner

The tuner sits on the article. Open **舒适调节**. Four controls update the page immediately:

| Control | What you change |
| --- | --- |
| 字的大小 | Text size, from 18px to 30px |
| 行与行的距离 | Line spacing |
| 背景感觉 | Background softness. A dark style stays on a dark ramp. |
| 每行长度 | How long each line is |

**撤回刚才的调整** undoes the last change. **恢复默认** returns to the built-in style you started from and removes **我的阅读方式** from the list. **保存为我的阅读方式** keeps an independent copy locally and selects it. The selected style shows **当前使用中**.

Nothing in this loop is sent off the device. Profiles and the reading place live in local storage under the `clarity` namespace.

## From reading to listening

Listening is the same article, continued.

Choose **Middle-Age Large Print** or **Low Fatigue Audio-Assisted**. A control appears on the page:

- **朗读** starts speech from the current paragraph.
- **暂停** pauses it.
- **下一段** moves to the next paragraph.

The voice is the browser [Web Speech API](https://developer.mozilla.org/docs/Web/API/Web_Speech_API). The text stays on your machine. Clarity Layer does not upload the article to a cloud voice. As each paragraph is spoken, that block is highlighted, so you can look away and find the same place again.

**Low Fatigue Audio-Assisted** also asks you to rest your eyes after about 11 minutes. The reminder counts down 20 seconds. You can dismiss it and keep reading. If speech is already playing, it can continue while you look away. The other styles leave this reminder off.

## Try the reader

You need [Node.js 20](https://nodejs.org/) or newer and [pnpm 9](https://pnpm.io/).

```bash
git clone https://github.com/mosas/clarity-layer.git
cd clarity-layer
pnpm install
pnpm dev:playground
```

Open <http://localhost:5174>. The playground loads a sample article. There you can switch styles, tune comfort, save a reading style, reload, and try listening.

The reader interface is in Chinese for the tuner, the save action, and the listen controls.

### Load the extension

```bash
pnpm build:extension
```

In Chrome or Edge:

1. Open `chrome://extensions` or `edge://extensions`.
2. Turn on **Developer mode**.
3. Choose **Load unpacked**.
4. Select the `packages/extension/dist` folder.

The extension name is **Clarity Layer**. It asks for `activeTab`, `scripting`, `storage`, and `contextMenus`. Access to every site is optional and stays off until you grant it.

On an ordinary article page, open the toolbar icon and choose **打开阅读器**. You can also right-click the page and choose **在 Clarity 阅读器中打开**, or press Alt+R. The article opens in a new tab. The original page stays as it is. Browser pages (`chrome://`, `edge://`), extension pages, the Chrome or Edge Web Store, and PDF addresses show a Chinese error instead of an empty reader.

The article is kept in `chrome.storage.session` only long enough to open that tab, then removed. Refreshing the reader tab asks you to open the article again from the original page. The playground remains the place to try a sample article without loading the extension.

## For developers

Clarity Layer is a pnpm workspace. Packages are TypeScript, strict mode, ESM.

| Package | Role |
| --- | --- |
| `@clarity/core` | Reading profile, the four presets, the document model, and guardrails. Pure TypeScript: no DOM and no network. |
| `@clarity/extractor` | Turns HTML into reading blocks. |
| `@clarity/reader-app` | The reader: column, styles, comfort tuner, listening controls, eye-rest reminder. |
| `@clarity/audio` | Paragraph speech queue, Web Speech driver, highlight sync, eye-rest timer. |
| `@clarity/storage` | Local profile and reading-position storage. |
| `@clarity/ai-controller` | Turns a short request into a profile patch. |
| `@clarity/extension` | Manifest V3 shell: popup, options, background, content script. |
| `@clarity/shared-ui` | Small shared controls. |
| `apps/playground` | Sample article for local use, on port 5174. |

A reading style is a `ReadingProfile`. The reader turns that profile into CSS variables named `--clarity-*`, written once onto the page. Chinese, Japanese, Korean, and mixed text use the Chinese line length. Other languages use the English line length.

A language model, when one is enabled later, returns a profile patch only. Applying CSS, updating the page, and saving the profile stay in the app. The tuner and the built-in styles need no API key.

```bash
pnpm test                 # vitest
pnpm dev:reader           # reader app on its own
pnpm dev:playground       # sample article on port 5174
pnpm dev:extension        # rebuild the extension as you edit
pnpm build                # build workspace packages
pnpm build:extension      # extension bundle plus manifest.json
```

`pnpm test` is the check to run before a pull request. One end-to-end spec, `tests/e2e/reader.spec.ts`, is still a placeholder and is skipped.

Contributor notes live in [`docs/`](docs/). Useful entry points:

- [`docs/01-vision.md`](docs/01-vision.md)
- [`docs/03-architecture.md`](docs/03-architecture.md)
- [`docs/04-profile-schema.md`](docs/04-profile-schema.md)
- [`docs/07-privacy.md`](docs/07-privacy.md)

## Privacy

- Reading styles and the last reading place stay on the device. The playground uses `localStorage`. The extension uses `chrome.storage`.
- The article is not uploaded for analytics, training, or product improvement.
- Listening uses the speech engine built into the browser.
- This release has no telemetry.

Details and the permission story are in [`docs/07-privacy.md`](docs/07-privacy.md).

## What comes next

This release is the local reader: a clean article, switchable styles, a live comfort tuner, a saved reading style, resume, and on-device listening on the two audio styles.

Next the project deepens the midlife fatigue experience: clearer type, speaking the current paragraph when you ask, and eye rest as a first-class control. After that come separate styles for particular visual needs — high contrast and low vision, zoom and reflow, color vision, glare, and a narrow focus — each one added only after people who live with that need have tried it. A Chrome Web Store listing is still ahead; today you load the unpacked extension.

## Contributing

Issues and pull requests are welcome at [github.com/mosas/clarity-layer](https://github.com/mosas/clarity-layer).

- Keep a change small, and add or update a test when behavior changes.
- Keep public names stable. Profile ids, `--clarity-*` variables, and the profile schema are contracts.
- Run `pnpm test` before you open a pull request.

## License

[MIT](LICENSE). Copyright (c) 2026 Justin Zhou.
