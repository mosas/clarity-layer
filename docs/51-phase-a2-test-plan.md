# 51 — Phase A2 Test Plan

## Purpose

This plan checks the Phase A2 loop specified in `docs/50-phase-a2-implementation-plan.md`.

Two exits are separate:

```text
Engineering exit — automated tests plus the manual checklist
Phase exit — engineering exit plus the eight-session validation gate
```

A green unit suite does not close Phase A2. A positive user comment outside the protocol does not close it either.

## Layers

```text
Layer 1 — Preset, patch, and contrast tests
Layer 2 — Reader component tests
Layer 3 — Manual playground and extension pass
Layer 4 — Target-user sessions
```

Layers 1 and 2 run in Vitest with jsdom. They do not call a network, a model, or `chrome.*`. Layer 3 is a person in a browser. Layer 4 is eight scheduled sessions.

## Layer 1 — Presets, patches, and contrast

File: `tests/profile/css-generator.spec.ts`

Keep the existing Middle-Age Large Print assertions. Add:

| Profile | Assertions |
| --- | --- |
| `low-fatigue-audio-assisted` | font size `23px`, weight `450`, line-height `1.9`, paragraph spacing `1.3em`, Chinese line `26`, English line `56`, background `#F5EFE3`, text `#222222`, highlight on, large controls on |
| both aging presets | `audio.enabled === true` |
| `middle-age-large-print` | `audio.eyeRestMode === false`, `behavior.breakReminderMinutes === 15`, rate `1` |
| `low-fatigue-audio-assisted` | `audio.eyeRestMode === true`, `behavior.breakReminderMinutes === 11`, rate `0.95` |

File: `tests/profile/comfort-controls.spec.ts`

Use the existing `applied()` helper so every case runs `buildPatchFromComfortControl`, then `validatePatch`, then `applyPatch`.

`text_clarity`:

- Day Comfort reads `450`. Middle-Age Large Print reads `600`. Evening Soft Dark reads `450`.
- Day Comfort at `600` becomes weight `600`, text `#1F2328`. At `400` it becomes weight `400`, text `#3A3A3A`.
- Applying `450` to Day Comfort leaves text `#242424`. Applying `600` to Middle-Age Large Print leaves text `#1F2328`. Applying `450` to Evening Soft Dark leaves text `#E6E0D6`.
- Evening Soft Dark at `600` uses `#F3EDE3`, not `#1F2328`. Evening Soft Dark at `400` uses `#C8C2B8`.
- `430` snaps to `450`. A boolean value on `text_clarity` does not move the control.
- Intent is `text_clarity`. Explanations are `已调整：文字更清楚。`, `已调整：文字更轻。`, and `已调整。` when the step does not change.
- The patch contains only `typography.fontWeight` and `colors.text`.
- `validatePatch(...).ok` is true for every preset at both ends.

Contrast matrix, same file, using `meetsContrast` at `4.5`:

- For each of the four presets, apply `text_clarity` at `400` and at `600`.
- On each of those results, also apply `background_softness` at `0` and at `3`.
- Body text against `colors.background` is at least 4.5:1.
- Body text against `colors.quoteBackground` is at least 4.5:1.
- Link color is unchanged from the preset.

`audio_assist`:

- `1` and `true` set `audio.enabled` and `audio.autoHighlight` to true.
- `0` and `false` set both to false.
- `audio.rate`, `audio.eyeRestMode`, and typography stay equal to the profile passed in.
- From Middle-Age Large Print, turning listening off leaves weight `600` and text `#1F2328`.
- Explanations: `已调整：可以朗读当前段落。` and `已调整：不再朗读当前段落。`
- `readComfortControl` returns `1` on both aging presets and `0` on Day Comfort.

`eye_rest`:

- Middle-Age Large Print at `1` sets `eyeRestMode` true and leaves `breakReminderMinutes` at `15`.
- Low Fatigue at `0` sets `eyeRestMode` false and leaves minutes at `11`.
- A fixture whose minutes are `5` becomes `10` when the switch turns on. A fixture whose minutes are `60` becomes `15`. Turning the switch off afterward leaves that clamped number in place and sets `eyeRestMode` false.
- `audio.enabled` and `audio.rate` stay unchanged.
- Explanations: `已调整：眼睛累时会提醒休息。` and `已调整：不再提醒休息。`

The four A1 controls keep their current tests and sentences.

File: `tests/contracts/public-api.spec.ts`

Assert `COMFORT_CONTROL_RANGES` has exactly these keys:

```text
text_size
line_spacing
background_softness
line_width
text_clarity
audio_assist
eye_rest
```

Preset ids stay the four ids already asserted. No fifth preset key.

```bash
pnpm test tests/profile/css-generator.spec.ts
pnpm test tests/profile/comfort-controls.spec.ts
pnpm test tests/contracts/public-api.spec.ts
```

## Layer 2 — Reader components

Follow the render style in `tests/reader/comfort-tuner.spec.tsx`: `createRoot`, `act`, and the profile store. Stub `window.speechSynthesis` with `speak`, `pause`, `resume`, and `cancel` spies before rendering `AudioControls`.

File: `tests/reader/comfort-tuner.spec.tsx`

- The open tuner shows `文字清晰度`, `需要时可以朗读当前段落`, and `眼睛累时提醒我休息一下`, in that order, after `每行长度`.
- On Day Comfort, clarity reads 「当前适中」. Raising it one step sets `--clarity-font-weight` to `500` and `--clarity-text` to `#222323`.
- On Evening Soft Dark, raising clarity from `450` to `500` sets `--clarity-text` to `#EBE4D8` and leaves `--clarity-bg` at `#121417`.
- The clarity row has `-` and `+` buttons. Shift+ArrowRight moves by `100`. Home and End reach `400` and `600`.
- On Day Comfort the listening switch reads `已关闭`. Activating it reads `已开启`, and `audio.enabled` is true. `speak` has not been called.
- Activating the rest switch on Middle-Age Large Print reads `已开启` and does not render `休息一下眼睛`.
- The polite live region receives the explanation sentences from the implementation plan, and not a sentence per slider event.
- State text is present. The tests do not treat color as the only on/off signal.
- With Middle-Age Large Print, each new step button and each switch has a target of at least 44px. Reuse the large-controls rule already covered for chrome if the tuner shares that variable.

File: `tests/reader/eye-rest.spec.tsx`

Keep the three existing gate tests. Add:

- Turning `eyeRestMode` on does not set `resting` before the interval.
- The existing fake-timer path still shows the overlay after the interval when the flag is on.

File: `tests/reader/reader-chrome.spec.tsx` or the comfort-tuner file

- Start on Low Fatigue, spy `speak`, press 「朗读」, and expect `speak` once.
- Turn `audio_assist` off. Expect `pause` once, the listen bar gone, and `speak` not called again.
- Turn `audio_assist` back on. The bar returns with 「朗读」. Speech does not start until that button is pressed.

File: `tests/reader/profile-persistence.spec.tsx`

- From Day Comfort, set clarity to `600`, listening on, and eye rest on.
- Save 「我的阅读方式」.
- Reset the store the way the existing reload test does.
- The restored profile has weight `600`, text `#1F2328`, listening on, highlight-follow on, eye rest on, and minutes `15`. Day Comfort stores 18, so turning eye rest on clamps the interval to the top of the 10–15 range.
- 「恢复默认」 returns Day Comfort: weight `450`, text `#242424`, listening off, eye rest off.
- 「撤回刚才的调整」 after a single clarity step returns the previous weight and text.

File: `tests/reader/profile-switcher.spec.tsx`

- After that save, switch to Evening Soft Dark and back to 「我的阅读方式」. The three saved fields are still the tuned ones.

```bash
pnpm test tests/reader/comfort-tuner.spec.tsx
pnpm test tests/reader/eye-rest.spec.tsx
pnpm test tests/reader/reader-chrome.spec.tsx
pnpm test tests/reader/profile-persistence.spec.tsx
pnpm test tests/reader/profile-switcher.spec.tsx
```

## Layer 3 — Manual pass

Run this after `pnpm test` is green. Automated tests do not replace it. A screenshot of the tuner is not the pass.

Playground:

```bash
pnpm dev:playground
```

Open `http://localhost:5174`. Use the sample article.

1. Start on 白天舒适. Open 舒适调节. Confirm the four existing controls still update the article, and that 撤回刚才的调整, 恢复默认, and 保存为我的阅读方式 still behave as they do today.
2. Move 文字清晰度 toward 清楚. The type gets heavier. The page stays on the warm paper. The scroll position stays put. The article does not flash.
3. Switch to 夜间柔暗. Move 文字清晰度 toward 清楚. The page stays dark. The type stays light and becomes heavier. Move it toward 轻. The type stays readable on the dark paper and on a quote.
4. Switch to 中年大字. Confirm listening controls are visible and silent. Turn 需要时可以朗读当前段落 off. The listen bar leaves, and nothing keeps speaking. Turn it on. The bar returns and stays silent until 朗读. Press 朗读, then 暂停, then 下一段.
5. Turn 眼睛累时提醒我休息一下 on. 「休息一下眼睛」 does not appear in that moment. Turn it off again. It still does not appear.
6. Switch to 低疲劳听读. The rest switch reads 已开启. Press 朗读 and confirm the spoken paragraph is marked.
7. Save 我的阅读方式, reload the playground, and confirm the tuned clarity, listening, and rest switch states return. Switch to 白天舒适 and back. The saved snapshot returns.
8. Use only the keyboard: open the tuner, move clarity, toggle both switches, save, and close. Focus remains visible. Every switch state is in words.

Extension, after `pnpm build:extension`, load `packages/extension/dist` unpacked:

1. On an ordinary article, use 打开阅读器. The same three controls work on the extracted article. The original tab stays as it was.
2. On a `chrome://` page, the Chinese guard message appears and no empty reader opens.
3. Reload the reader tab. The session handoff still asks for the article to be opened again. The saved reading style from the playground or extension storage is still available on the next successful open.

Stop conditions for Layer 3:

- Speech starts from the switch.
- The rest overlay appears as soon as the switch turns on.
- Evening text turns dark, or a light page turns white while clarity moves.
- The saved style loses one of the three settings after reload.
- A control is icon-only, or its on/off state is color alone.

## Layer 4 — Validation gate

The roadmap gate is: at least 5 aging or fatigue readers report a meaningful comfort improvement through Comfort Tuner live adjustment.

Run this only after Layers 1–3 pass. Fixing a Layer 3 defect restarts Layer 4 from zero.

### Who is invited

Invite adults who describe their own long-article reading as tiring: small type, harsh white pages, or eyes that give up before the article ends. The recruitment focus is ages 40–55, matching the earlier user-testing note. People outside that band can be included when they describe the same fatigue. Do not ask for a diagnosis, a prescription, or a disability label. Do not turn anyone away for lacking one.

Schedule 8 completed sessions before looking at the success count. A session that stops early is replaced until 8 sessions finish. Do not add a 9th session to reach the count.

### What one session is

Use one Chinese long article, the same article for every session, opened in the Clarity reader. Start every session on 白天舒适.

1. The reader reads for about 3 minutes and says what makes the page hard. Ask for a comfort score from 1 to 5. 1 means they want to stop. 5 means they could continue without effort.
2. Point once at 中年大字 and at 舒适调节. Do not operate the controls for them. They may switch to 低疲劳听读 and press 朗读 once.
3. They read for about another 3 minutes on the settings they chose.
4. Ask for the score again, whether they want to keep the result as 我的阅读方式, and what they would change next.
5. Write their words down. Note whether they found the three new controls, whether speech started by itself, and whether the rest overlay appeared on its own during the session.

A session counts as a meaningful improvement only when both are true:

- the second score is at least one point higher than the first;
- they say the second stretch was easier to keep reading, in their own words.

Choosing 保存为我的阅读方式 supports that reading. It does not replace either condition.

### What the gate decides

Phase A2 passes when at least 5 of the 8 sessions meet both conditions.

If 4 or fewer do, the phase stays open. Record which control they could not find, which change they undid, and which sentence in the reader they misunderstood. Change the tuner or the preset only through a new slice in `docs/50-phase-a2-implementation-plan.md`, rerun Layers 1–3, and run 8 new sessions.

### What these sessions are for

The notes decide whether the three controls and the two aging presets help people finish an article. They are not a vision assessment, a comparison with medical treatment, or a claim that the reader treats eye strain.

## Records

Keep, next to the phase notes:

- the commit the sessions ran on;
- the article title and URL;
- eight rows: first score, second score, kept the saved style or not, found each new control or not, speech started by itself or not, rest overlay appeared during the session or not;
- the sentences people used for "easier" or for trouble.

Do not store the article body in the repository.

## Full engineering command

```bash
pnpm test
pnpm --filter @clarity/core build
pnpm --filter @clarity/reader-app build
pnpm --filter @clarity/audio build
pnpm --filter @clarity/extension build
```

`tests/e2e/reader.spec.ts` stays the skipped placeholder. It is not part of this phase's exit.
