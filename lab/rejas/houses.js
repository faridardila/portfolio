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
export const INK = '#141414', RED = '#c52929', DARKRED = '#8f1a1f', TEAL = '#3aa89c', DEEP = '#17564f', WHITE = '#fbfaf6', GREY = '#d9d5ca', CLAY = '#c4622d', BRICK = '#a8482a', MINT = '#e3f3ea'

// A row of clay roof tiles, each one a round-ended strip of paper.
export const tiles = (x, y, w, n, h = 22) => Array.from({ length: n }, (_, i) => {
  const t = w / n, a = x + i * t
  return `<path fill="${i % 2 ? CLAY : '#a94f22'}" d="M${a} ${y}h${t + .6}v${h - t / 2}a${t / 2} ${t / 2} 0 0 1 ${-t - .6} 0z"/>`
}).join('')
export const fern = (x, y, s, c) => [-62, -34, -8, 18, 46, 68].map((r) => `<path fill="${c}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C-9 -14 -8 -36 0 -52C8 -36 9 -14 0 0z"/>`).join('')
// Brick courses, each row shifted by half a brick; and a climbing rose beside the window.
export const bricks = () => {
  let out = ''
  for (let r = 0; r < 15; r++) for (let i = 0; i < 9; i++) if (rnd() > .52) {
    const x = 10 + i * 38 + (r % 2 ? -16 : 0), y = 214 + r * 22
    if (x > 6 && x < 296) out += `<path fill="${rnd() > .5 ? '#bd5a37' : '#963d22'}" d="M${x} ${y}h33v17h-33z"/>`
  }
  return `<g style="filter:none">${out}</g>`
}
export const rose = () => {
  let out = `<path fill="none" stroke="${DEEP}" stroke-width="5" d="M322 600C300 540 338 480 322 420S334 320 318 262 262 226 196 232"/>`
  const stem = [[312, 556], [326, 520], [318, 486], [328, 448], [316, 404], [330, 366], [322, 326], [330, 290], [308, 254], [284, 240], [252, 236], [222, 236], [196, 232]]
  stem.forEach(([x, y], i) => { out += `<path fill="${i % 2 ? TEAL : DEEP}" transform="translate(${x} ${y}) rotate(${i % 2 ? 60 : -70}) scale(.36)" d="M0 0C-16 -14 -14 -40 0 -56C14 -40 16 -14 0 0z"/>` })
  for (const i of [1, 3, 6, 8, 10, 12]) { const [x, y] = stem[i]; out += `<circle cx="${x}" cy="${y}" r="9" fill="#f3b8b8"/><circle cx="${x + 1}" cy="${y - 1}" r="4" fill="${RED}"/>` }
  return out
}
export const surround = (c, y, over = 14) => rect(c, 35 - over, y - over, 270 + over * 2, 210 + over * 2) + rect(c, 35 - over - 8, y + 210 + over - 4, 270 + over * 2 + 16, 12)

export const HOUSES = [
  { name: 'Ventanilla Social', scene: 'ventanilla', design: 'butterfly', bars: MINT, glass: '#2a0c0e', y: 246, art: () =>
    rect(RED, 6, 150, 328, 450) + poly(RED, [[6, 152], [170, 62], [334, 152]]) + `<g transform="rotate(-28.7 170 52)">${tiles(-24, 44, 196, 13)}</g><g transform="rotate(28.7 170 52)">${tiles(168, 44, 196, 13)}</g>`
    + `<circle cx="170" cy="150" r="25" fill="${WHITE}"/><circle cx="170" cy="150" r="16" fill="${DARKRED}"/>` + surround(WHITE, 246) + rect(DARKRED, 6, 542, 328, 58) + fern(48, 604, 1, DEEP) + fern(292, 604, .8, TEAL) },
  { name: 'Senselife', scene: 'senselife', design: 'lyre', bars: INK, glass: '#a9d8d1', y: 226, art: () =>
    rect(WHITE, 4, 118, 332, 482) + rect(WHITE, 50, 92, 240, 40) + rect(WHITE, 112, 68, 116, 40) + rect(TEAL, 0, 128, 340, 12) + rect(TEAL, 118, 78, 104, 9) + [0, 1, 2].map((i) => rect(TEAL, 148 + i * 16, 98, 8, 22)).join('')
    + surround(TEAL, 226) + rect(TEAL, 4, 526, 332, 74) + rect(DEEP, 4, 526, 332, 9) + fern(170, 604, .9, DEEP) },
  { name: 'Aquanova', scene: 'aquanova', design: 'garden', bars: MINT, glass: '#0c2f2b', y: 256, art: () =>
    rect(RED, 244, 60, 34, 90) + rect(DARKRED, 238, 54, 46, 12) + rect(BRICK, 6, 206, 328, 394) + bricks() + poly(WHITE, [[6, 208], [110, 44], [214, 208]]) + poly(INK, [[-4, 212], [104, 38], [118, 38], [226, 212], [210, 212], [111, 56], [12, 212]])
    + rect(INK, 106, 70, 8, 138) + rect(INK, 58, 140, 104, 8) + poly(INK, [[62, 206], [106, 146], [112, 152], [72, 206]]) + poly(INK, [[158, 206], [114, 146], [108, 152], [148, 206]]) + tiles(212, 184, 126, 8, 26)
    + surround(WHITE, 256) + rect(DEEP, 6, 552, 328, 48) + fern(36, 604, .9, TEAL) + fern(306, 604, 1, TEAL) + rose() },
  { name: 'PosYa!', scene: 'posya', design: 'panels', bars: '#ffd84d', glass: '#17302d', y: 236, art: () =>
    rect(INK, 6, 132, 328, 468) + rect(GREY, -4, 112, 348, 24) + rect(RED, 6, 136, 328, 34) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => rect(INK, 20 + i * 40, 142, 20, 20, .8)).join('')
    + surround(GREY, 236) + rect(GREY, 6, 536, 328, 64) + [0, 1, 2, 3, 4, 5].map((i) => rect(i % 2 ? RED : TEAL, 14 + i * 54, 546, 44, 44)).join('') },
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


// One house with a window that opens, as HTML.
export const houseHTML = (h, i) => `<section class="house" id="casa-${h.scene}" style="--top:${h.y / 6}%;--bars:${h.bars};--glass:${h.glass}">
  <svg viewBox="0 0 340 600" aria-hidden="true">${h.art()}</svg>
  <button class="window" data-i="${i}" aria-expanded="false" aria-label="${h.name}">
    <img class="scene" src="${SCENES}${h.scene}.svg" alt="" draggable="false"><span class="glass"></span><span class="leaf l"></span><span class="leaf r"></span>
  </button><span class="plate">${h.name}</span></section>`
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
