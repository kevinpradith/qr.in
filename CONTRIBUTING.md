# Contributing

Issues and pull requests are welcome. qr.in is small on purpose, so most of this
is about keeping it that way.

## What the project will not take on

These are the decisions it is built on:

- **No build step, no framework, no package manager.** The page is opened from
  disk. A change that needs compiling does not belong here. The one
  `package.json` is in `test/`, for a decoder that the page never sees.
- **No request at runtime.** No CDN, no font, no analytics.
- **No edits to `qrcode.js`.** It is a copy of the upstream build, byte for byte.
  To change what it does, change how `app.js` calls it.
- **No step back in accessibility.** Contrast, focus, the size of what you press
  and the `radiogroup` semantics all matter. `test.js` checks the contrast.

## Where things are

| File | What it is |
| --- | --- |
| `index.html` | The markup, the whole stylesheet, and the script that applies the preferences before the first paint |
| `app.js` | The content, the drawing, the downloads, and the strings in both languages |
| `qrcode.js` | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 |
| `test.js`, `test/` | The tests |
| `vercel.json`, `.vercelignore` | The response headers of the hosted copy, and which files it holds |
| `docs/design.md` | Why the page is built the way it is |

Read [the design notes](docs/design.md) before you change the layout or a colour.
Gaps come off one scale and every colour is a pair that is checked. A change that
brings in a number of its own says why in the pull request.

## Checks

```sh
node test.js
```

This has to print `ok`. New logic gets an assertion in the same file.

```sh
npm ci --prefix test
npm test --prefix test
```

This makes up texts, networks and contacts, draws their codes and reads them back
with a decoder that shares no code with the page. Run it when you change what goes
into a code. When it fails, it prints the smallest content that breaks.

If you change the layout, measure it again.
[The design notes](docs/design.md#fitting-the-window) say how.

## How a change reaches `main`

`main` only takes pull requests, also from the maintainer. The checks have to pass
on top of the current `main`, and what is merged there goes live.

Commit messages follow
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), in English
and in the imperative. The subject says what changed, and the body says why if
that is not obvious:

```text
feat: add a calendar event
fix: round the quiet zone so modules land on whole pixels
docs: explain why there are two blues
```

## Adding a language

1. Add a block to `STRINGS` in `app.js`. `test.js` compares its keys with the
   others.
2. Add a radio button to the language control in `index.html`, and the code to the
   script in the head, which only accepts `en` and `id`.
3. Look at `applyLanguage` in `app.js` and at `data-other` in the stylesheet: they
   reserve room for one other language, not for two.
4. Check that the preference controls still hold their longest label.
