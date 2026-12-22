// npm ci --prefix test && npm test --prefix test
// Draws codes for content nobody picked and reads them back with a decoder that
// shares no code with the page. fast-check makes the content up, and shrinks a
// case that fails to the smallest one that does.
const assert = require('node:assert')
const { test } = require('node:test')
const fc = require('fast-check')
const jsQR = require('jsqr')
const { context, els, pick, rects } = require('./page.js')

// Looking for the smallest failing case can take minutes. What it has after a few
// seconds is small enough to read.
fc.configureGlobal({ interruptAfterTimeLimit: 15_000 })

// What a camera would see: the squares the page painted, as pixels.
function scan() {
  rects.length = 0
  context.render()
  const { width } = els.canvas
  const pixels = new Uint32Array(width * width).fill(0xffffffff)
  const [, ...modules] = rects // The first one is the background.
  for (const [left, top, size] of modules) {
    for (let row = top; row < top + size; row++) {
      pixels.fill(0xff000000, row * width + left, row * width + left + size)
    }
  }
  return jsQR(new Uint8ClampedArray(pixels.buffer), width, width).data
}

// Half of it what a keyboard types, half every character Unicode has room for.
const text = (minLength, maxLength) =>
  fc.oneof(...['grapheme-ascii', 'binary'].map((unit) =>
    fc.string({ unit, minLength, maxLength, size: 'max' })))

// A phone stops reading a value at a separator, unless a backslash is before it.
const value = (separators) => `((?:\\\\.|[^\\\\${separators}])*)`
const plain = (escaped) => escaped.replace(/\\(.)/gs, '$1')

test('every text comes back out of its code', () => {
  pick('kind', 'text')
  fc.assert(fc.property(text(1, 120), fc.constantFrom('L', 'M', 'Q', 'H'), (content, level) => {
    pick('ec', level)
    els.text.value = content
    assert.strictEqual(scan(), content)
  }))
  pick('ec', 'M')
})

test('a network keeps its name and its password, whatever is in them', () => {
  pick('kind', 'wifi')
  const field = value(';,:"')
  const secured = new RegExp(`^WIFI:T:(WPA|WEP);S:${field};P:${field};;$`, 's')
  const open = new RegExp(`^WIFI:T:(nopass);S:${field};;$`, 's')

  fc.assert(fc.property(text(1, 32), text(0, 63), fc.constantFrom('WPA', 'WEP', 'nopass'),
    (name, password, security) => {
      pick('sec', security)
      els.ssid.value = name
      els.wifiPass.value = password
      const isOpen = security === 'nopass'
      const [, ...got] = scan().match(isOpen ? open : secured)
      assert.deepStrictEqual(got.map(plain), isOpen ? [security, name] : [security, name, password])
    }))
})

test('a contact card holds what was typed, and no property for an empty field', () => {
  pick('kind', 'vcard')
  const fields = { ORG: els.cardOrg, TEL: els.cardPhone, EMAIL: els.cardEmail, URL: els.cardUrl }
  const field = value(';,')
  const line = new RegExp(`^([A-Z]+):${field}(;;;;)?$`, 's')
  // The browser takes the line breaks out of a single-line field.
  const typed = text(0, 40).map((s) => s.replace(/[\r\n]/g, ''))

  fc.assert(fc.property(typed, fc.array(typed, { minLength: 4, maxLength: 4 }), (name, rest) => {
    els.cardName.value = name
    Object.values(fields).forEach((el, i) => (el.value = rest[i]))
    const filled = Object.entries(fields).map(([property, el]) => [property, el.value.trim()])
      .filter(([, content]) => content)

    const [begin, version, ...lines] = scan().split('\r\n')
    assert.deepStrictEqual([begin, version, lines.pop()],
      ['BEGIN:VCARD', 'VERSION:3.0', 'END:VCARD'])
    assert.deepStrictEqual(
      lines.map((l) => l.match(line).slice(1, 3).map(plain)),
      [['N', name.trim()], ['FN', name.trim()], ...filled])
  }))
})
