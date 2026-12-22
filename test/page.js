// The page without a browser: a stub DOM just wide enough to load app.js.
// test.js and round-trip.test.js both start from it.
const fs = require('node:fs')
const vm = require('node:vm')

const listeners = new Map()
const stub = (props) => {
  const el = {
    ...props,
    addEventListener(type, fn) {
      const key = `${el.id || el.value}:${type}`
      listeners.set(key, [...(listeners.get(key) || []), fn])
    },
  }
  return el
}
const fire = (el, type = 'input') => {
  for (const fn of listeners.get(`${el.id || el.value}:${type}`)) fn()
}

const rects = []
const ctx = { fillStyle: '', fillRect: (x, y, w, h) => rects.push([x, y, w, h]) }

const els = {
  text: stub({ id: 'text', value: 'https://example.com' }),
  size: stub({ id: 'size', value: '512', min: '128', max: '2048', style: { setProperty() {} } }),
  sizeOut: stub({}),
  ecOut: stub({}),
  len: stub({}),
  fg: stub({ id: 'fg', value: '#000000' }),
  bg: stub({ id: 'bg', value: '#ffffff' }),
  quiet: stub({ id: 'quiet', value: '4' }),
  canvas: stub({ getContext: () => ctx, toBlob() {} }),
  meta: stub({}),
  error: stub({}),
  png: stub({}),
  svg: stub({}),
  copy: stub({}),
  ssid: stub({ id: 'ssid', value: '' }),
  wifiPass: stub({ id: 'wifiPass', value: '' }),
  cardName: stub({ id: 'cardName', value: '' }),
  cardOrg: stub({ id: 'cardOrg', value: '' }),
  cardPhone: stub({ id: 'cardPhone', value: '' }),
  cardEmail: stub({ id: 'cardEmail', value: '' }),
  cardUrl: stub({ id: 'cardUrl', value: '' }),
  'panel-text': stub({}),
  'panel-wifi': stub({}),
  'panel-vcard': stub({}),
}

const radio = (name, value, checked) => stub({ id: `${name}-${value}`, name, value, checked })
const groups = {
  ec: ['L', 'M', 'Q', 'H'].map((v) => radio('ec', v, v === 'M')),
  kind: ['text', 'wifi', 'vcard'].map((v) => radio('kind', v, v === 'text')),
  sec: ['WPA', 'WEP', 'nopass'].map((v) => radio('sec', v, v === 'WPA')),
  theme: ['auto', 'light', 'dark'].map((v) => radio('theme', v, v === 'auto')),
  lang: ['en', 'id'].map((v) => radio('lang', v, v === 'en')),
}
const translated = ['lede', 'appearance', 'auto', 'themeLight', 'themeDark', 'language',
  'contentLabel', 'kindText', 'kindWifi', 'kindVcard', 'wifiSsid', 'wifiPassword',
  'wifiSecurity', 'wifiOpen', 'cardName', 'cardOrg', 'cardPhone', 'cardEmail', 'cardUrl',
  'ecLabel', 'sizeLabel', 'colours', 'colourDark', 'colourLight', 'quietLabel', 'quietHint',
  'downloadPng', 'copy', 'footer', 'madeBy'].map((key) => stub({ dataset: { i18n: key } }))

const storage = new Map()
const html = { lang: 'en', dataset: {} }

const sandbox = {
  document: {
    documentElement: html,
    getElementById: (id) => els[id],
    querySelectorAll: (sel) =>
      sel === '[data-i18n]' ? translated : groups[sel.replace(/input\[name="(\w+)"\]/, '$1')] || [],
    createElement: () => ({ click() {} }),
  },
  localStorage: { setItem: (k, v) => storage.set(k, v), getItem: (k) => storage.get(k) },
  navigator: {},
  URL: { createObjectURL: () => '', revokeObjectURL() {} },
  Blob: class {},
  setTimeout,
  console,
}
sandbox.window = sandbox
const context = vm.createContext(sandbox)
const read = (f) => fs.readFileSync(`${__dirname}/../${f}`, 'utf8')
vm.runInContext(read('qrcode.js'), context)
vm.runInContext(read('app.js'), context)

// Checks one radio button of a group and unchecks the others.
const pick = (group, value) => groups[group].forEach((r) => (r.checked = r.value === value))

module.exports = { context, els, fire, groups, html, pick, read, rects, storage, translated }
