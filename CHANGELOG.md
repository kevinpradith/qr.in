# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- The readme is a third of its length. The reasons behind the design moved to
  `docs/design.md`, and what no longer held is gone.

### Added

- The footer says who made the page, in both languages, and links to the
  author's own site.

### Fixed

- The controls and the preview stay where they are when the language changes. At
  many widths below 1000px an Indonesian text took a line more, and everything
  under it went down by 21 or 26px.
- The segments for the appearance and the language are 26px high. They were 21,
  under the 24 that WCAG 2.5.8 sets for a target with nothing around it.
- The choices for the security of a Wi-Fi network stay in their column. In
  Indonesian they stood 20px out of it.
- The links in the footer are underlined. They were told apart from the text
  around them by colour alone, with 1.06:1 between the two where WCAG 1.4.1 asks
  for 3:1 or another cue.

### Security

- The site holds the page and its licences and nothing else. The tests, the
  documentation and the workflow files were published next to it.

## [1.1.0] - 2026-09-04

This version went live without a tag, so its link compares two commits.

### Added

- A content picker: text or link, a Wi-Fi network, or a contact card. Both
  formats are assembled from fields and escaped, because `\`, `;`, `,`, `:` and
  `"` in a network name or password, and `\`, `;` and `,` in a contact field,
  end the value early otherwise. An open network omits the `P` field rather than
  sending an empty one, an empty contact field stays out of the card, and the
  card carries `N` as well as `FN`.
- The text box is remembered between visits, under `qr.in:text`. The Wi-Fi
  password and the contact fields are deliberately not stored.

### Changed

- The content picker doubles as the text area's label, so the "Text or link"
  caption is gone: the chosen segment already says it.
- Below 50rem of viewport height the card padding and the gaps drop to the
  bottom rung of the φ ladder and the text area gives up two lines, which keeps
  the text and Wi-Fi panels scroll-free at 1366x768, 1280x800 and 1024x768 with
  a control group more on the page than before.

### Fixed

- Fields in a grid row could overlap the column beside them: an `<input>` is
  about twenty characters wide by default and a grid item's automatic minimum
  size is its content, so the item was wider than its track.

## [1.0.1] - 2026-09-04

### Fixed

- The page scrolled on every laptop. Vertical space was keyed to the viewport's
  width, so a 1920px screen was given 288px of outer margin around 639px of
  content and the footer sat below the fold. Vertical space follows the
  viewport's height now, and the preview square and the gaps in both cards give
  way before a scrollbar appears. 1920x1080, 1600x900, 1440x900, 1366x768,
  1280x800 and 1024x768 all fit without scrolling.

### Added

- `vercel.json`: a content security policy with no `connect-src`, so the
  browser refuses every fetch, XHR and WebSocket rather than the page merely
  not making one. The two inline blocks are pinned by hash, and `test.js` fails
  if a hash goes stale. `nosniff`, `no-referrer`, a permissions policy and both
  cross-origin policies come with it.
- Contributing guidelines, a code of conduct, issue forms and a pull request
  checklist.

### Changed

- The site is served from <https://qr-in.kevinpradith.my.id/>. GitHub Pages is
  switched off, and with it the Jekyll opt-out it needed.
- `qrcode.js` is marked vendored and excluded from the editor config, so the
  copy stays identical to the upstream build.

## [1.0.0] - 2026-09-04

First public release.

### Added

- QR code generation from any text or link, entirely in the browser.
- Error correction L / M / Q / H, download size, quiet zone, and both colours.
- Download as PNG or SVG, and copy the image to the clipboard.
- Auto / Light / Dark appearance and English / Bahasa Indonesia, both remembered
  in `localStorage` and applied before the first paint.
- `node test.js`: a stub DOM that checks the module grid, the scaling, the SVG
  output, the encoding, the wording in both languages, and the palette contrast.

### Fixed

- Text outside ASCII was encoded as one truncated byte per character, so a code
  containing an accent, an emoji or any non-Latin script decoded to garbage.
  Byte mode is now UTF-8.
- A fractional quiet zone put every module on a half pixel, which a scanner
  reads as a blur. The value is rounded as well as clamped.
- The object URL for a download was revoked in the same tick as the click, which
  cancels the download in Firefox and Safari.
- The error message reserved one line and wraps to two below about 700px, so
  showing it pushed the preview down.

[Unreleased]: https://github.com/kevinpradith/qr.in/compare/9cd5870f7f3e38465522ff0077a5a1d4204d5da7...main
[1.1.0]: https://github.com/kevinpradith/qr.in/compare/v1.0.1...9cd5870f7f3e38465522ff0077a5a1d4204d5da7
[1.0.1]: https://github.com/kevinpradith/qr.in/releases/tag/v1.0.1
[1.0.0]: https://github.com/kevinpradith/qr.in/releases/tag/v1.0.0
