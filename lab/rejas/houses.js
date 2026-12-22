// Paper houses of Bogotá and the window bars that hang on them.
import { BOX, DESIGNS, path } from './bars.js'
const still = matchMedia('(prefers-reduced-motion: reduce)')
const SCENES = import.meta.url.replace(/[^/]*$/, '')

let seed = 11
export const reseed = (n) => { seed = n }
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
export const cut = (pts, a = 1.2) => pts.map(([x, y]) => `${(x + (rnd() - .5) * 2 * a).toFixed(1)},${(y + (rnd() - .5) * 2 * a).toFixed(1)}`).join(' ')
export const poly = (fill, pts, a) => `<polygon fill="${fill}" points="${cut(pts, a)}"/>`
export const rect = (fill, x, y, w, h, a) => poly(fill, [[x, y], [x + w / 2, y], [x + w, y], [x + w, y + h], [x, y + h]], a)

/* ---------- palette: every colour has one job ---------- */
export const YELLOW = '#ffd84d', RED = '#c52929', BLUE = '#1f3f94' // sky and paint: the three colours of the flag
export const WHITE = '#fbfaf6', STONE = '#d9d5ca', INK = '#141414' // limewash, stone, iron and text
export const CLAY = '#c4622d', EARTH = '#a8482a' // roof tiles, pots and tree trunks
export const SIGN = '#0b6e49' // road signs
export const MIST = '#7cc4a4', TEAL = '#3aa89c', DEEP = '#17564f' // hills and leaves
export const DARKRED = '#8f1a1f', NAVY = '#142a66' // shade of red and blue, for the base of a painted wall

/* ---------- parts of a Colombian house, in a 340 x 600 box that stands on its bottom edge ---------- */
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')

// A hipped roof of clay tiles: strips that open out towards the eave, a ridge, and the beam that holds it.
export const roof = (top, eave, beam = EARTH, inset = 44, n = 15) => {
  const x0 = -8, x1 = 348, a = (i) => x0 + inset + (x1 - x0 - inset * 2) * i / n, b = (i) => x0 + (x1 - x0) * i / n, r = (x1 - x0) / n / 2
  return rect(beam, 0, eave - 2, 340, 15) + each(12, (i) => rect(beam, 12 + i * 28, eave + 8, 9, 13, .5))
    + each(n, (i) => `<path fill="${i % 2 ? CLAY : EARTH}" d="M${a(i).toFixed(1)} ${top}H${(a(i + 1) + .5).toFixed(1)}L${(b(i + 1) + .5).toFixed(1)} ${eave}a${r} ${r * .7} 0 0 1 ${-2 * r - .5} 0z"/>`)
    + rect(EARTH, x0 + inset - 6, top - 7, x1 - x0 - inset * 2 + 12, 12)
}
export const wall = (color, top, base, height = 62) => rect(color, 6, top, 328, 600 - top) + rect(base, 6, 600 - height, 328, height)
// Double doors with panels.
export const door = (x, y, w, h, color, frame = WHITE) => rect(frame, x - 7, y - 7, w + 14, h + 7, .8) + rect(color, x, y, w, h, .8)
  + [0, 1].map((k) => [0, 1].map((j) => `<path fill="none" stroke="${frame}" stroke-width="2.5" d="M${x + w * (.1 + k * .5)} ${y + h * (.08 + j * .46)}h${w * .3}v${h * .36}h${-w * .3}z"/>`).join('')).join('') + rect(INK, x + w / 2 - 1.2, y, 2.4, h, .2)
// Clay pot with flowers, standing or hanging from the eave.
export const flowers = (x, y, s, petal, heart = YELLOW) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-19, -8], [0, -20], [19, -8], [-9, -2], [11, -1]].map(([a, b], i) => `<path fill="${i % 2 ? TEAL : DEEP}" transform="translate(${a} ${b}) rotate(${a * 3})" d="M0 9C-11 2 -9 -13 0 -20C9 -13 11 2 0 9z"/>`).join('')}${[[-17, -12], [1, -24], [18, -11], [-3, -6]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6.500" fill="${petal}"/><circle cx="${a}" cy="${b}" r="2.4" fill="${heart}"/>`).join('')}<path fill="${CLAY}" d="M-17 2h34l-5 24h-24z"/><path fill="${EARTH}" d="M-19 0h38v7h-38z"/></g>`.replaceAll('6.500', '6.5')
export const hanging = (x, eave, petal, heart) => `<path stroke="${INK}" stroke-width="1.6" fill="none" d="M${x} ${eave + 10}v16M${x} ${eave + 26}l-11 26M${x} ${eave + 26}l11 26"/>` + flowers(x, eave + 54, .62, petal, heart)
// Wooden balcony: slab on brackets, turned rail and flowers on top.
export const balcony = (y, h, color, x = 10, w = 320) => [0, 1, 2, 3].map((i) => poly(color, [[x + 18 + i * (w - 48) / 3, y + h], [x + 30 + i * (w - 48) / 3, y + h], [x + 30 + i * (w - 48) / 3, y + h + 20]], .5)).join('')
  + `<g>${each(Math.round(w / 15), (i) => rect(color, x + 5 + i * (w - 14) / (Math.round(w / 15) - 1), y, 4.5, h, .4))}</g>` + rect(color, x - 2, y - 4, w + 4, 8, .8) + rect(color, x - 6, y + h - 3, w + 12, 11, .8)
export const surround = (c, y, over = 14) => rect(c, 35 - over, y - over, 270 + over * 2, 210 + over * 2) + rect(c, 35 - over - 8, y + 210 + over - 4, 270 + over * 2 + 16, 12)
export const fern = (x, y, s, c) => [-62, -34, -8, 18, 46, 68].map((r) => `<path fill="${c}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C-9 -14 -8 -36 0 -52C8 -36 9 -14 0 0z"/>`).join('')
// Upper floor with three doors that open on to a balcony.
export const upper = (color, frame, petal, heart) => [30, 134, 238].map((x) => door(x, 112, 72, 128, color, frame)).join('') + balcony(184, 52, color) + [118, 222].map((x) => flowers(x, 162, .74, petal, heart)).join('')

// A white road sign with black capitals names the house.
export const plaque = (y, w, t) => `<rect x="${170 - w / 2}" y="${y - 4}" width="${w}" height="40" rx="5" fill="${WHITE}"/><rect x="${173.5 - w / 2}" y="${y - .5}" width="${w - 7}" height="33" rx="3" fill="none" stroke="${INK}" stroke-width="2"/><text transform="translate(170 ${y + 26}) scale(.84 1)" text-anchor="middle" font-family="Overpass" font-weight="700" font-size="29" letter-spacing="1" fill="${INK}">${t.toUpperCase()}</text>`

/* Every house is limewash with one paint, or one paint with white trim, always under clay. */
export const HOUSES = [
  { name: 'Ventanilla Social', scene: 'ventanilla', design: 'butterfly', bars: WHITE, glass: '#2a0c0e', y: 268, top: 186, art: () =>
    wall(RED, 186, DARKRED) + surround(WHITE, 268) + roof(96, 192) + fern(40, 604, .9, DEEP) + fern(298, 604, .7, TEAL) },
  { name: 'Senselife', scene: 'senselife', design: 'lyre', bars: INK, glass: '#b9c6e6', y: 296, top: 84, art: () =>
    wall(WHITE, 84, BLUE, 52) + upper(BLUE, STONE, RED) + surround(BLUE, 296) + roof(16, 88, BLUE) },
  { name: 'Aquanova', scene: 'aquanova', design: 'garden', bars: WHITE, glass: '#0c2f2b', y: 286, top: 176, art: () =>
    wall(WHITE, 176, DEEP) + surround(DEEP, 286) + roof(84, 180, DEEP) + [44, 128, 212, 296].map((x, i) => hanging(x, 180, i % 2 ? YELLOW : RED, i % 2 ? RED : YELLOW)).join('') },
  { name: 'PosYa!', scene: 'posya', design: 'panels', bars: INK, glass: '#5a1215', y: 296, top: 84, art: () =>
    wall(YELLOW, 84, RED, 52) + upper(RED, WHITE, WHITE, RED) + surround(WHITE, 296) + roof(16, 88, RED) },
]

export function hang(win, design, version, grow) {
  const { w, h } = BOX
  const items = [...DESIGNS[design](rnd, version), { piece: 'frame', points: [[0, 0], [w, 0], [w, h], [0, h], [0, 0], [w, 0]] }]
  for (const side of ['l', 'r']) {
    const clip = `clip-${win.dataset.i}-${side}`
    const stile = side === 'l' ? w / 2 - 2.6 : w / 2 + 2.6
    win.querySelector(`.leaf.${side}`).innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><clipPath id="${clip}"><rect x="${side === 'l' ? -6 : w / 2}" y="-6" width="${w / 2 + 6}" height="${h + 12}"/></clipPath><g clip-path="url(#${clip})">${items.map((p) => `<path data-piece="${p.piece}" pathLength="1" d="${path(p)}"/>`).join('')}<path data-piece="frame" pathLength="1" d="M${stile} 0V${h}"/></g></svg>`
  }
  if (grow && !still.matches) for (const leaf of win.querySelectorAll('.leaf')) {
    [...leaf.querySelectorAll('path')].reverse().forEach((p, i) => {
      const a = p.animate([{ strokeDasharray: '0 1.1' }, { strokeDasharray: '1.1 0' }], { duration: 420, delay: i * 14, easing: 'ease-out', fill: 'backwards' })
      a.finished.catch(() => {})
    })
  }
}

// Close the opening of a house, with its bars or in its own way.
export const shut = (win, h) => h.close ? h.close(win) : hang(win, h.design, h.version ?? 0)

// One house with a window that opens, as HTML.
export const houseHTML = (h, i) => `<section class="house" id="casa-${h.scene}" style="--top:${h.y / 6}%;--bars:${h.bars};--glass:${h.glass}">
  <svg viewBox="0 0 340 600" aria-hidden="true">${h.art()}</svg>
  <button class="window" data-i="${i}" aria-expanded="false" aria-label="${h.name}">
    <img class="scene" src="${h.picture ?? `${SCENES}${h.scene}.svg`}" alt="" draggable="false"><span class="glass"></span><span class="leaf l"></span><span class="leaf r"></span>
  </button><span class="plate" lang="${h.lang ?? 'es'}" translate="no">${h.sign ?? h.name}</span></section>`
export const toggle = (win, open = !win.classList.contains('open')) => { win.classList.toggle('open', open); win.setAttribute('aria-expanded', open) }

// The sun follows the pointer, so the bars throw their shadows on the rooms.
export function followSun(windows) {
  let queued = false
  addEventListener('pointermove', (e) => {
    if (queued || still.matches) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      for (const win of windows) {
        const r = win.getBoundingClientRect(), dx = r.x + r.width / 2 - e.clientX, dy = r.y + r.height / 2 - e.clientY, d = Math.hypot(dx, dy) || 1
        const reach = Math.min(16, 3 + d / 34)
        win.style.setProperty('--sx', `${(dx / d * reach).toFixed(1)}px`)
        win.style.setProperty('--sy', `${(dy / d * reach).toFixed(1)}px`)
      }
    })
  })
}
