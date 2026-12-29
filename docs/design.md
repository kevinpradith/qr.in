# Design notes

Why qr.in is built the way it is, for whoever wants to change it. How to use it
is in the [README](../README.md).

## What goes into a code

There are three kinds of content. Wi-Fi and contact are put together from fields
instead of being typed as a template, because both formats end a value at a
separator that is not escaped, and nothing says so when that goes wrong.

- **Text or link:** what is in the box.
- **Wi-Fi:** `WIFI:T:WPA;S:<name>;P:<password>;;`. A `\`, `;`, `,`, `:` or `"` in
  the name or the password is escaped, so a network called `Kevin's; wifi` still
  joins. An open network has no `P` at all, which is not the same as an empty one.
- **Contact:** a vCard 3.0 card. A `\`, `;` or `,` is escaped, and a line break
  becomes `\n`. A field that was left empty stays out of the card, because an
  empty property imports as a blank field. `N` is written next to `FN`, since an
  address book may drop a card without it.

## How a code is drawn

A QR generator can get two things wrong without anybody noticing:

- **Bytes are UTF-8.** By default the vendored library keeps the low byte of each
  character. Anything above U+00FF, such as an emoji or a non-Latin script, would
  then read back as something else. `app.js` switches to the library's own UTF-8
  encoder before it encodes anything.
- **A module covers whole pixels.** Half a pixel is a blur to a scanner. So the
  size you ask for is a ceiling: it is rounded down to a whole number of pixels
  for each module, never below one, and the quiet zone is rounded too. The page
  prints the size you really get under the preview.

## Spacing and type

The gaps come from one ratio, φ = 1.618. Its steps are custom properties at the
top of the stylesheet, `--phi-1` to `--phi-8`, each written out as a number.

A gap that flexes does so between two steps of that scale. Vertical space follows
the height of the window and horizontal space its width: if both follow the width,
a wide monitor gets so much margin that the footer falls off a laptop.

Type has two scales, because the page is half prose and half control panel. Prose
runs at 16, 25.9 and 41.9px, which is φ again. Controls run at the sizes that
macOS uses: 15px for what you type or press, 13px for the labels beside it. Lines
of text end at 66 characters or earlier.

## Fitting the window

The controls and the preview sit side by side in a 1.618 : 1 split, and stack
below 44rem. On a window lower than 50rem the gaps close up and the text box
gives up two lines before the page starts to scroll. A phone on its side drops
the line under the title.

With text or Wi-Fi the page fits without scrolling at 1920x1080, 1600x900,
1440x900, 1366x768, 1280x800 and 1024x768. A contact has five fields and scrolls
by up to 29px on the lowest of these, which is why the preview is sticky. This
number has to stay at zero for the other two:

```js
document.documentElement.scrollHeight - window.innerHeight
```

## Theme and language

A script in the head puts both preferences on the root element before the first
paint. Any later, and the page would flash in the other theme or language on every
load. Reading them is wrapped in a `try`, because some privacy modes refuse
storage. The preference then lasts for one visit.

- **Three appearances, not two.** A switch between light and dark is wrong as soon
  as the system changes with the time of day, and offers no way back to following
  it. "Auto" is the default and does just that.
- **One set of colours.** Each colour is a `light-dark()` pair, so the control only
  changes `color-scheme`. There is no second palette to forget.
- **Languages by their own name.** Each label carries the `lang` it names, so a
  screen reader says "Bahasa Indonesia" in Indonesian. There are no flags: a flag
  is a country, and a language is not. The first visit follows the browser.

### Nothing moves

The controls and the preview stay where they are when the language changes. A
sentence that may need another line keeps room for both languages: `app.js` puts
the other one in `data-other`, and the stylesheet lays it over the first, unseen.
The two preference controls have fixed widths that hold the longest label.

The message "too much text for one QR code" takes two lines on a narrow window, so
its box is always two lines high. Otherwise the preview would jump down in the
moment the text no longer fits.

To check, paste this into the console of the page, at a few widths. It has to say
`-1`:

```js
const tops = () => [...document.querySelectorAll('.prefs, .field, .segmented, .card, button')]
  .map((element) => element.getBoundingClientRect().top)
const speak = (lang) => {
  document.querySelector(`[for=lang-${lang}]`).click()
  return tops()
}
const english = speak('en')
speak('id').findIndex((top, i) => top !== english[i])
```

## Colour

`test.js` checks every pair that the page draws against WCAG 2.2: 4.5:1 for text
(1.4.3), 3:1 for the edge of a control and for the focus ring (1.4.11). Two things
follow from that:

- **Controls have a real edge.** It is `#86868b`, 3.6:1 on white. The hairline
  around a card is 1.25:1, which is fine for a card, but the edge of a text box is
  all that says where it is.
- **There are two blues.** `--accent` is a fill with white text on it, and
  `--accent-text` is read as text or drawn as a line. In dark mode neither can do
  both: white on `#0a84ff` is 3.65:1, and that blue is needed on the dark
  background, where it is 4.66:1.

Buttons and controls are at least 25px high, over the 24 that WCAG asks for (2.5.8).
The slider answers over its full height of 42px, not only on the knob.

The surface follows macOS: the system font, white cards on a grey desk, and the
accent colour only for focus and for the main button.

## Response headers

`vercel.json` sends a policy with the page, so that the browser stands behind most of
"nothing leaves this page":

```text
default-src 'none'; script-src 'self' 'sha256-…'; style-src 'sha256-…';
img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
```

There is no `connect-src`, so the browser refuses every fetch and WebSocket, to
the page's own address too. Scripts, styles and images from elsewhere are refused
as well, and so is an inline script that somebody managed to inject.

Two ways out are left to a script that runs in the page all the same. It can lead the
tab to another address with the text in it, and it can open a WebRTC connection, for
which only a [draft of the standard](https://w3c.github.io/webappsec-csp/#directive-webrtc)
has a directive. Chrome 159 does not know it yet. Both were tried on the hosted page in
December 2026. So the policy is the second lock. The first is that there is no code from
elsewhere in here, except `qrcode.js`, and that is a copy in this repository.

The two hashes belong to the inline stylesheet and the inline script. After a
change to either one the hosted page would lose it while the copy on disk looks
right, so `test.js` compares them with `index.html` and prints the hash that
`vercel.json` should hold.
