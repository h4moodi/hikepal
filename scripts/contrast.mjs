#!/usr/bin/env node
/**
 * Checks every colour pair the app actually uses against WCAG AA:
 * 4.5:1 for text, 3:1 for icons and the outlines of controls.
 * Text that sits on a photo is checked against the darkened overlay behind it.
 *
 * Run with: npm run contrast
 */

const C = {
  page: '#F6F8F5',
  surface: '#FFFFFF',
  tint: '#E8F0E3',
  ink: '#1A2B22',
  inkSoft: '#59655D',
  green: '#2E7D32',
  greenHover: '#2A712D',
  greenPress: '#276929',
  greenInk: '#256428',
  orange: '#F4A03E',
  orangeHover: '#DE9238',
  orangePress: '#CD8633',
  star: '#B45F06',
  error: '#B3261E',
  outline: '#7F8C84',
  rule: '#E1E6DD',
  whiteHover: '#F2F2F2',
  whitePress: '#DCDCDC',
  mapLand: '#E3ECDC',
  mapHill: '#D3DFC8',
  mapContour: '#C3D0B8',
  mapLake: '#BCDADA',
}

/** Black-green overlay used over photographs, at the alpha used there. */
const overlay = (alpha) => mix('#0A120E', '#FFFFFF', alpha)

const pairs = [
  // Text on the page and on cards
  ['Text on page', C.ink, C.page, 'text'],
  ['Text on card', C.ink, C.surface, 'text'],
  ['Text on tinted panel', C.ink, C.tint, 'text'],
  ['Text on white button, hover', C.ink, C.whiteHover, 'text'],
  ['Text on white button, pressed', C.ink, C.whitePress, 'text'],
  ['Secondary text on page', C.inkSoft, C.page, 'text'],
  ['Secondary text on card', C.inkSoft, C.surface, 'text'],
  ['Secondary text on tinted panel', C.inkSoft, C.tint, 'text'],
  ['Error text on page', C.error, C.page, 'text'],
  ['Error text on card', C.error, C.surface, 'text'],

  // Green
  ['Green label on page', C.green, C.page, 'text'],
  ['Green label on card', C.green, C.surface, 'text'],
  ['Green label on white button, hover', C.green, C.whiteHover, 'text'],
  ['Green label on white button, pressed', C.greenPress, C.whitePress, 'text'],
  ['White label on green button', C.surface, C.green, 'text'],
  ['White label on green button, hover', C.surface, C.greenHover, 'text'],
  ['White label on green button, pressed', C.surface, C.greenPress, 'text'],
  ['Green text on tinted panel', C.greenInk, C.tint, 'text'],
  ['Green text on map land', C.greenInk, C.mapLand, 'text'],
  ['Green text on map hill', C.greenInk, C.mapHill, 'text'],

  // Orange, which never carries white
  ['Dark label on orange button', C.ink, C.orange, 'text'],
  ['Dark label on orange button, hover', C.ink, C.orangeHover, 'text'],
  ['Dark label on orange button, pressed', C.ink, C.orangePress, 'text'],

  // Toast
  ['White text on toast', C.surface, C.ink, 'text'],

  // Text over photographs, through the overlay
  ['White headline over photo', C.surface, overlay(0.9), 'text'],
  ['White text on featured card', C.surface, overlay(0.92), 'text'],
  ['White label on glass button', C.surface, mix('#FFFFFF', overlay(0.8), 0.15), 'text'],
  ['Logo at the top of a photo', C.surface, overlay(0.7), 'text'],

  // Icons and outlines, 3:1
  ['Star and weather icons on page', C.star, C.page, 'icon'],
  ['Star and weather icons on card', C.star, C.surface, 'icon'],
  ['Weather icons on tinted panel', C.star, C.tint, 'icon'],
  ['Green icons on page', C.green, C.page, 'icon'],
  ['Green icons on card', C.green, C.surface, 'icon'],
  ['Outline of a control on card', C.outline, C.surface, 'icon'],
  ['Outline of a control on page', C.outline, C.page, 'icon'],
  ['Route line on map land', C.green, C.mapLand, 'icon'],
  ['Route line on map hill', C.green, C.mapHill, 'icon'],
  ['Route line on map contour', C.green, C.mapContour, 'icon'],
  ['Visited pin on map land', C.green, C.mapLand, 'icon'],
  ['Visited pin on map hill', C.green, C.mapHill, 'icon'],
  ['Pin outline on map land', C.greenPress, C.mapLand, 'icon'],
  ['Pin outline on map hill', C.greenPress, C.mapHill, 'icon'],
  ['Pin outline against orange fill', C.greenPress, C.orange, 'icon'],
  ['Pin outline against white fill', C.greenPress, C.surface, 'icon'],
  ['Flag on planned pin', C.ink, C.orange, 'icon'],
  ['Tick on visited pin', C.surface, C.green, 'icon'],
  // Flat map fills are decoration; their outlines and labels carry the meaning.
  ['Lake outline on map land', C.greenInk, C.mapLand, 'icon'],
  ['Lake outline against the lake', C.greenInk, C.mapLake, 'icon'],
  ['Focus ring on page', C.green, C.page, 'icon'],
  ['Focus ring on card', C.green, C.surface, 'icon'],
]

function parse(hex) {
  const value = hex.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16))
}

function mix(front, back, alpha) {
  const f = parse(front)
  const b = parse(back)
  const out = f.map((channel, i) => Math.round(channel * alpha + b[i] * (1 - alpha)))
  return `#${out.map((c) => c.toString(16).padStart(2, '0')).join('')}`
}

function luminance(hex) {
  const [r, g, b] = parse(hex).map((channel) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function ratio(a, b) {
  const la = luminance(a)
  const lb = luminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

const results = pairs.map(([name, front, back, kind]) => {
  const value = ratio(front, back)
  const needed = kind === 'text' ? 4.5 : 3
  return { name, front, back, kind, value, needed, pass: value >= needed }
})

const width = Math.max(...results.map((r) => r.name.length))
for (const r of results) {
  const mark = r.pass ? 'pass' : 'FAIL'
  console.log(
    `${mark}  ${r.name.padEnd(width)}  ${r.front} on ${r.back}  ${r.value.toFixed(2)}:1  (needs ${r.needed}:1, ${r.kind})`,
  )
}

const failures = results.filter((r) => !r.pass)
console.log(`\n${results.length - failures.length} of ${results.length} colour pairs pass WCAG AA.`)

if (failures.length > 0) {
  console.log('\nThese pairs fail:')
  for (const r of failures) {
    console.log(`  ${r.name}: ${r.value.toFixed(2)}:1, needs ${r.needed}:1`)
  }
  process.exit(1)
}
