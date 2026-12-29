# qr.in

[![CI](https://github.com/kevinpradith/qr.in/actions/workflows/ci.yml/badge.svg)](https://github.com/kevinpradith/qr.in/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen.svg)](THIRD-PARTY.md)

A QR code from any text, link, Wi-Fi network or contact, drawn by your own
browser. Nothing is uploaded, and there is no server behind it.

**[Open qr.in](https://qr-in.kevinpradith.my.id/)**

![The page in light mode: the text on the left, the QR code on the right](docs/screenshot-light.png)

## What it does

- **Content:** text or a link, a Wi-Fi network, or a contact card. A `;` or a `,`
  in a network name or a contact field is escaped for you.
- **Look:** error correction L, M, Q or H, the size in pixels, the quiet zone and
  both colours.
- **Result:** a PNG or an SVG to download, or the image on the clipboard.
- **Page:** English or Bahasa Indonesia, light or dark. Once it is open it needs
  no connection.

The code holds exactly what you typed. It goes through no short link, so nobody
counts the scans and no service can switch it off later.

## Run your own copy

There is nothing to install and nothing to build. The page is `index.html` with
`app.js` and `qrcode.js`, and it works from disk:

```sh
git clone https://github.com/kevinpradith/qr.in.git
cd qr.in
xdg-open index.html   # "open" on macOS, "start" on Windows, or a double click
```

The colours need a browser with
[`light-dark()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark):
Chrome 123, Firefox 120, Safari 17.5 or later. Copying the image needs Firefox
127.

To host it, put those three files on any static host. There is no build command
and no output directory. `vercel.json` holds the response headers of the hosted
copy, and [the design notes](docs/design.md#response-headers) say what they are
for.

## Privacy

Nothing leaves the page: no upload, no request while it runs, no analytics. The
hosted copy also sends a content security policy under which the browser refuses
every fetch and loads nothing from another address.

The page keeps three things in your browser, under `localStorage`: the
appearance (`qr.in:theme`), the language (`qr.in:lang`) and what is in the text
box (`qr.in:text`). It never keeps the fields of a Wi-Fi network or a contact.

## Tests

```sh
node test.js
```

This runs the page's script without a browser and checks the drawing, the
wording in both languages, the contrast of the colours and the response headers.
It needs Node.js and nothing else, and prints `ok`. A second set of tests reads
the finished codes back with another decoder:

```sh
npm ci --prefix test
npm test --prefix test
```

## Help and contributing

Ask in the [discussions](https://github.com/kevinpradith/qr.in/discussions), and
report what does not work as an
[issue](https://github.com/kevinpradith/qr.in/issues). For a security problem
see [SECURITY.md](SECURITY.md).

Pull requests are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) says what the
project will not take on, [the design notes](docs/design.md) say why the page is
built the way it is, and the [code of conduct](CODE_OF_CONDUCT.md) applies to
everyone.

qr.in is made and looked after by [Kevin Praditiansyah](https://kevinpradith.cv).

## Licence

[MIT](LICENSE). `qrcode.js` is
[qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 by
Kazuhiko Arase, MIT as well, with its notice in [THIRD-PARTY.md](THIRD-PARTY.md).
