// What makes the street feel like Bogotá: corner shops, painted skirtings, the skyline, power lines, the red bus on the avenue behind, and the flag.
import { BLUE, CLAY, DARKRED, DEEP, EARTH, INK, MIST, NAVY, RED, STONE, TEAL, WHITE, YELLOW, flowers, poly, rect } from '../rejas/houses.js'

const AMBER = '#f2a20c' // the yellow of the flag, darker than the sky so it can be seen on it
const HAZE = '#c98556', PANE = '#f0d3a8' // brick and windows, far away
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
const dot = (c, x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line = (c, w, d) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`
const shape = (c, d) => `<path fill="${c}" d="${d}"/>`
const word = (t, x, y, size, c, more = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Overpass" font-weight="700" font-size="${size}" fill="${c}" ${more}>${t}</text>`
const SNACKS = [RED, YELLOW, BLUE, WHITE, CLAY, MIST]
const packet = (x, y, w, h, i) => rect(SNACKS[i % 6], x, y, w, h, .5) + rect(SNACKS[(i + 3) % 6], x + w * .22, y + h * .34, w * .56, h * .32, .2)
// A wire rack full of snacks, the kind that stands by the door of every corner shop.
const rack = (x, y, w, h, start) => rect(DARKRED, x, y, w, h, .5) + each(5, (r) => each(3, (c) => packet(x + 4 + c * (w - 6) / 3, y + 5 + r * (h - 10) / 5, (w - 14) / 3, (h - 10) / 5 - 6, start + r * 2 + c)))
  + line(RED, 4, `M${x} ${y + h + 6}V${y}H${x + w}V${y + h + 6}`) + dot(INK, x + 5, y + h + 5, 5) + dot(INK, x + w - 5, y + h + 5, 5)
const crate = (x, y) => rect(BLUE, x, y, 48, 26, .5) + each(3, (i) => rect(NAVY, x + 6 + i * 13, y + 7, 9, 11, .2)) + rect(NAVY, x, y + 23, 48, 3, .2)
const bricks = (x0, x1, y0, y1, c) => each(Math.floor((y1 - y0) / 24), (r) => each(Math.floor((x1 - x0) / 46), (i) => (i * 7 + r * 5) % 3 ? '' : rect(c, x0 + 6 + i * 46 + r % 2 * 20, y0 + 8 + r * 24, 24, 8, .4)))
const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="5"/>` + dot(INK, x, y, 4)
const bicycle = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${wheel(-44, -32, 30)}${wheel(44, -32, 30)}${line(c, 6, 'M-44 -32L-22 -76H26L-3 -32H-44M-3 -32L-26 -84M44 -32L24 -86')}${line(INK, 6, 'M-36 -87H-16M24 -86L21 -98H38')}${dot(INK, -3, -32, 7)}</g>`

/* ---------- shops of the neighbourhood, in the same 340 x 600 box as the houses ---------- */
const MISSION = 'H36V218Q58 218 70 200Q104 148 170 148Q236 148 270 200Q282 218 304 218V232H' // the curved top of an old façade
const mission = (c, trim) => shape(c, `M6 600V232${MISSION}334V600z`) + line(trim, 10, `M9 232${MISSION}331`)
export const SHOPS = {
  tienda: () => mission(MIST, WHITE) + rect(DEEP, 6, 552, 328, 48)
    + rect(WHITE, 34, 236, 272, 62) + rect(RED, 34, 290, 272, 8, .4) + word('LA ESQUINA', 170, 263, 28, RED, 'letter-spacing="1"') + word('DE DON JUAN', 170, 286, 23, INK, 'letter-spacing="1"')
    + `<circle cx="170" cy="194" r="22" fill="${WHITE}"/>` + shape(RED, 'M156 188h28l-4 20h-20z') + line(RED, 3, 'M161 188q9 -16 18 0')
    // inside: shelves, a lit counter and somebody's scales
    + rect(INK, 62, 318, 216, 282) + rect(YELLOW, 74, 322, 192, 6, .3) + each(3, (r) => rect(CLAY, 74, 372 + r * 38, 192, 5, .4) + each(12, (i) => rect(SNACKS[(i * 5 + r * 2) % 6], 78 + i * 15.6, 372 + r * 38 - 16 - (i * 3 + r) % 4 * 3, 11, 16 + (i * 3 + r) % 4 * 3, .4)))
    + rect(STONE, 112, 482, 118, 118) + rect(MIST, 120, 494, 102, 58, .4) + each(6, (i) => dot([YELLOW, CLAY, WHITE][i % 3], 130 + i * 16, 542, 7)) + each(5, (i) => dot([CLAY, YELLOW, RED][i % 3], 137 + i * 16, 519, 6)) + rect(WHITE, 120, 525, 102, 3, .2)
    + each(4, (i) => packet(i % 2 ? 252 : 70, 336 + Math.floor(i / 2) * 26, 17, 22, i * 2 + 1)) + each(4, (i) => packet(i % 2 ? 232 : 90, 336 + Math.floor(i / 2) * 26, 17, 22, i + 2))
    // the strip of little flags that every brand gives away
    + each(12, (i) => shape(i % 2 ? WHITE : RED, `M${50 + i * 20} 304h20v22a10 10 0 0 1 -20 0z`)) + rect(DARKRED, 48, 301, 244, 6, .4)
    + rack(12, 416, 64, 172, 0) + rack(264, 416, 64, 172, 3) + crate(82, 574) + crate(82, 546) + crate(84, 518) + poly(TEAL, [[232, 564], [260, 564], [256, 600], [236, 600]], .4),
  panaderia: () => rect(CLAY, 6, 232, 328, 368) + [[34, 50], [122, 96], [256, 50]].map(([x, w]) => rect(CLAY, x, 208, w, 30)).join('') + bricks(34, 300, 212, 590, EARTH)
    + [6, 304].map((x) => rect(WHITE, x, 196, 30, 404) + rect(STONE, x - 4, 188, 38, 12) + rect(WHITE, x + 5, 176, 20, 14)).join('') + rect(EARTH, 6, 572, 328, 28)
    + rect(WHITE, 46, 252, 248, 54) + word('PANADERÍA', 170, 292, 38, EARTH, 'letter-spacing="1.5"')
    + rect(INK, 46, 366, 152, 142) + rect(YELLOW, 54, 374, 136, 126, .4) + [418, 458, 498].map((y, r) => rect(EARTH, 54, y, 136, 5, .3) + each(5, (i) => r === 1 ? shape(CLAY, `M${59 + i * 27} ${y}c-3 -20 22 -20 19 0z`) : r ? shape(EARTH, `M${57 + i * 27} ${y}v-13q11 -12 22 0v13z`) : `<circle cx="${68 + i * 27}" cy="${y - 10}" r="8" fill="none" stroke="${CLAY}" stroke-width="6"/>`)).join('')
    + rect(WHITE, 40, 506, 164, 10) + rect(WHITE, 216, 366, 80, 234) + rect(DEEP, 223, 373, 66, 227) + rect(MIST, 231, 384, 50, 112, .4) + dot(YELLOW, 282, 512, 4) + rect(WHITE, 240, 420, 32, 20, .4) + rect(RED, 244, 428, 24, 4, .2)
    + each(9, (i) => shape(i % 2 ? WHITE : RED, `M${41.5 + i * 28.5} 324h28.5l${(i - 4) * 1.6} 40a14.25 11 0 0 1 -28.5 0z`)) + rect(EARTH, 38, 319, 264, 8, .4),
  bicicletas: () => mission(BLUE, STONE) + rect(DARKRED, 6, 400, 328, 200) + bricks(10, 330, 402, 560, RED) + rect(BLUE, 6, 556, 328, 44)
    + each(7, (i) => poly(YELLOW, [[50 + i * 40, 238], [63 + i * 40, 252], [50 + i * 40, 266], [37 + i * 40, 252]], .5))
    + rect(WHITE, 28, 282, 284, 96) + bicycle(80, 364, .56, RED) + word('BICICLETAS', 212, 331, 28, BLUE) + word('ALMACÉN Y TALLER', 212, 354, 15, RED)
    + rect(STONE, 26, 420, 116, 112) + rect(INK, 34, 428, 100, 96) + line(WHITE, 3.5, 'M34 460H134M34 492H134M54 428V524M74 428V524M94 428V524M114 428V524') + line(WHITE, 3.5, 'M56 424c0 -16 22 -16 28 0c6 -16 28 -16 28 0')
    + rect(STONE, 166, 410, 146, 190) + rect(INK, 174, 436, 130, 164) + word('TALLER', 239, 430, 19, RED) + [204, 244, 284].map((x) => `<circle cx="${x}" cy="468" r="17" fill="none" stroke="${STONE}" stroke-width="4"/>`).join('') + rect(TEAL, 184, 536, 110, 64, .5) + rect(MIST, 184, 530, 110, 8, .4)
    + bicycle(226, 602, .86, YELLOW) + bicycle(92, 602, .86, RED),
}

/* ---------- the skyline, drawn upwards from the street ---------- */
// Torre Colpatria with its lights on, in the colours of the flag.
const lights = (x0, n, step, w, top, skew) => each(n, (i) => { const x = x0 + i * step, y = top - i * skew; return [[AMBER, 0, .5], [BLUE, .5, .75], [RED, .75, 1]].map(([c, a, b]) => rect(c, x, y + a * 330, w, (b - a) * 330 + 1, .2)).join('') })
const colpatria = () => rect(INK, 6, -930, 3, 70, .2) + dot(RED, 7.5, -932, 5) + poly(INK, [[-16, -830], [-16, -876], [48, -864], [48, -830]], .5) + poly('#2a2622', [[-66, 0], [-66, -826], [-28, -856], [-28, 0]], .5) + poly('#38332e', [[-28, 0], [-28, -856], [66, -838], [66, 0]], .5)
  + lights(-61, 4, 8.6, 5, -800, 6) + lights(-19, 7, 12, 7, -818, -2)
// Brick towers that climb in steps, like the ones near the hills, and plain blocks. Far away, so they are pale.
const block = (w, h, steps = 1, wall = HAZE, pane = PANE) => { // steps < 0: the high side is on the right
  const n = Math.abs(steps), top = (x) => -h + Math.min(n - 1, Math.floor((steps < 0 ? w / 2 - x : x + w / 2) / w * n)) * 46
  const edge = Array.from({ length: n }, (_, i) => { const a = -w / 2 + w * i / n, y = top(a + 1); return [[a, y], [a + w / n, y]] }).flat()
  return poly(wall, [[-w / 2, 0], ...edge, [w / 2, 0]], .6) + each(Math.floor((h - 440) / 44), (r) => each(Math.floor(w / 26), (i) => { const x = -w / 2 + (w % 26) / 2 + 7 + i * 26, y = -h + 16 + r * 44; return y < Math.max(top(x), top(x + 12)) + 8 ? '' : rect((i + r * 3) % 5 ? pane : WHITE, x, y, 12, 18, .4) }))
}
const PALE = '#dcb98c', SAGE = '#5f9c8a' // other fronts in the haze
// The tower with its neighbours, and the rest of the city: how many house widths from the left, or from the tower.
export const SKYLINE = [
  { near: -150, w: 118, art: () => block(118, 690, 2) }, { near: 0, tower: true, art: colpatria }, { near: 128, w: 130, art: () => block(130, 640, 4) },
  ...[[.25, 104, 620, 1, PALE], [.62, 92, 700, -2], [1.45, 130, 610, 3], [2.1, 84, 720, 1, SAGE, MIST], [2.45, 104, 640, -2, PALE], [3.05, 118, 670, 2], [3.75, 92, 610, 1, PALE], [4.1, 104, 690, -3], [5.75, 92, 710, 1, SAGE, MIST], [6.1, 118, 640, 2, PALE], [6.75, 130, 690, -4], [7.4, 92, 620, 1, PALE], [8.1, 118, 680, 2], [8.8, 104, 630, -2]]
    .map(([at, w, h, steps, wall, pane]) => ({ at, w, art: () => block(w, h, steps, wall, pane) })),
]

/* ---------- power lines: concrete posts with a transformer, and sneakers thrown over the cable ---------- */
export const WIRES = [[-30, 648], [30, 648], [-22, 616], [22, 616]] // where each cable is held
export const pylon = (box) => rect('#b3aea2', -7, -676, 14, 676, .5) + rect(INK, -36, -652, 72, 7, .4) + rect(INK, -28, -620, 56, 7, .4) + WIRES.map(([x, y]) => rect(WHITE, x - 3, -y - 12, 6, 9, .3)).join('')
  + (box ? rect('#8b867b', 8, -590, 34, 52, .6) + rect(INK, 12, -598, 5, 9, .2) + rect(INK, 31, -598, 5, 9, .2) + rect(INK, -8, -572, 18, 5, .2) : '')
const sneaker = (c) => shape(c, 'M-9 0H9L11 20C22 26 34 28 36 38V42H-11z') + shape(WHITE, 'M-12 40H37V47Q36 50 32 50H-8Q-12 50 -12 46z') + shape(WHITE, 'M25 29C32 31 36 34 36 40H22z') + line(WHITE, 2.6, 'M4 12L13 8M7 19L17 14M13 25L22 19')
export const SNEAKERS = () => line(INK, 2.6, 'M-1 0C-8 18 -14 30 -13 44M1 0C6 24 14 40 15 62') + `<g transform="translate(-14 42) rotate(66)">${sneaker(RED)}</g><g transform="translate(16 60) rotate(48)">${sneaker(RED)}</g>`

/* ---------- painted skirtings, as in the towns of Antioquia: each one tells what its house is about ---------- */
const petal = (c, n, a, b) => each(n, (i) => `<ellipse cy="${-a}" rx="${b}" ry="${a * .72}" fill="${c}" transform="rotate(${i * 360 / n})"/>`)
const MOTIFS = { // drawn around 0, 0, within 17 on each side
  window: (c) => `<path fill="none" stroke="${c}" stroke-width="3" d="M-12 15V-5A12 12 0 0 1 12 -5V15zM0 -17V15M-12 2H12"/>`,
  heart: (c) => shape(c, 'M0 15C-18 2 -17 -13 -8 -13C-3 -13 0 -9 0 -6C0 -9 3 -13 8 -13C17 -13 18 2 0 15z'),
  pulse: (c) => line(c, 3.5, 'M-17 2H-8L-3 -13L4 14L8 2H17'),
  drop: (c) => shape(c, 'M0 -17C10 -4 13 2 13 6A13 11 0 0 1 -13 6C-13 2 -10 -4 0 -17z'),
  waves: (c) => [-9, 1, 11].map((y) => line(c, 3.5, `M-17 ${y}q8.5 -9 17 0t17 0`)).join(''),
  orange: (c) => dot(c, 0, 3, 13) + shape(MIST, 'M0 -9C2 -18 12 -18 15 -15C12 -8 5 -7 0 -9z'),
  tag: (c) => shape(c, 'M-15 -12H4L16 1L4 14H-15z') + dot(INK, 5, 1, 3),
  circle: (c) => dot(c, 0, 0, 14), square: (c) => rect(c, -13, -13, 26, 26, .6), triangle: (c) => poly(c, [[0, -15], [16, 13], [-16, 13]], .6),
  book: (c) => shape(c, 'M-17 -11Q-8 -15 -1.5 -10V13Q-8 8 -17 12zM17 -11Q8 -15 1.5 -10V13Q8 8 17 12z'),
  code: (c) => line(c, 4, 'M-7 -10L-16 0L-7 10M7 -10L16 0L7 10M3 -13L-3 13'),
  star: (c) => poly(c, Array.from({ length: 10 }, (_, i) => { const a = (i / 5 - .5) * Math.PI, q = i % 2 ? 7 : 17; return [Math.cos(a) * q, Math.sin(a) * q + 1] }), .4),
  flower: (c) => petal(c, 6, 10, 5) + dot(WHITE, 0, 0, 4.5),
  bird: (c) => shape(c, 'M-17 -6C-9 -8 -5 -3 -1 -1C1 -12 8 -15 15 -12L17 -8L12 -7C11 6 2 13 -8 11L-14 15L-12 7C-15 3 -13 -2 -17 -6z'),
}
// [height of the band, panels, line above it, motifs in turn]
const SKIRTS = {
  ventanilla: [62, [RED, DARKRED], YELLOW, [['window', YELLOW], ['flower', WHITE]]],
  senselife: [52, [BLUE, NAVY], RED, [['heart', RED], ['pulse', WHITE]]],
  aquanova: [62, [TEAL, DEEP], YELLOW, [['drop', WHITE], ['waves', MIST]]],
  posya: [52, [DARKRED, RED], WHITE, [['orange', YELLOW], ['tag', WHITE]]],
  taller: [62, [NAVY, BLUE], WHITE, [['circle', RED], ['square', YELLOW], ['triangle', CLAY]]],
  uifce: [44, [DEEP, TEAL], RED, [['code', WHITE], ['book', YELLOW]]],
  cewas: [62, [DARKRED, RED], WHITE, [['waves', MIST], ['drop', WHITE]]],
  professionals: [52, [BLUE, NAVY], RED, [['star', YELLOW], ['flower', WHITE]]],
  contest: [52, [NAVY, BLUE], YELLOW, [['code', WHITE], ['star', YELLOW]]],
  hackathon: [52, [DARKRED, RED], WHITE, [['bird', YELLOW], ['star', WHITE]]],
  contacto: [62, [BLUE, NAVY], YELLOW, [['flower', YELLOW], ['bird', WHITE]]],
}
const skirt = ([h, panels, trim, motifs]) => each(7, (i) => { const [m, c] = motifs[i % motifs.length], w = 328 / 7; return rect(panels[i % 2], 6 + i * w, 600 - h, w + .5, h, .3) + `<g transform="translate(${6 + (i + .5) * w} ${600 - h / 2 + 2}) scale(${(h - 14) / 38})">${MOTIFS[m](c)}</g>` }) + rect(trim, 6, 598 - h, 328, 5, .4)
// What people leave by the wall: pots, a cat, a sleeping dog.
const pot = (x, k, petals, heart) => flowers(x, 600 - 26 * k, k, petals, heart)
const cat = (x) => `<g transform="translate(${x} 600)">${line(INK, 6, 'M14 -4C30 -4 30 -22 24 -30')}${shape(INK, 'M-15 0C-17 -22 -10 -32 -8 -38C-14 -44 -13 -56 -13 -62L-5 -56H5L13 -62C13 -56 14 -44 8 -38C10 -32 19 -22 17 0z')}${dot(YELLOW, -5, -48, 2.4)}${dot(YELLOW, 5, -48, 2.4)}</g>`
const dog = (x) => `<g transform="translate(${x} 600)">${line(STONE, 7, 'M44 -6C58 -6 60 -14 56 -20')}${shape(STONE, 'M-30 0C-34 -26 -4 -34 16 -32C40 -30 50 -16 48 0z')}${shape(STONE, 'M-54 0C-60 -14 -46 -30 -30 -28C-16 -26 -14 -8 -20 0z')}${shape(EARTH, 'M-34 -28C-22 -32 -14 -20 -18 -8C-26 -8 -32 -18 -34 -28z')}${dot(INK, -55, -5, 4)}${line(INK, 2.2, 'M-46 -14q4 3 8 0')}</g>`
const BY_THE_WALL = {
  ventanilla: () => pot(300, 1.05, YELLOW, RED), senselife: () => pot(38, .95, RED) + pot(304, .95, WHITE), aquanova: () => cat(290), posya: () => dog(86),
  taller: () => pot(306, 1.05, RED), uifce: () => pot(36, .95, YELLOW, RED) + pot(306, .95, RED), cewas: () => pot(44, 1.05, YELLOW, RED),
  professionals: () => pot(36, .95, RED), contest: () => cat(48), hackathon: () => pot(304, .95, WHITE, RED), contacto: () => pot(66, 1.1, RED) + pot(276, 1.1, YELLOW, RED),
}
// Paints the skirting right over the wall, behind doors and benches, which is why the wall comes first in every house.
export const decorate = (key, art) => () => art().replace(/^(<polygon[^>]*>){2}/, (walls) => walls + skirt(SKIRTS[key])) + (BY_THE_WALL[key]?.() ?? '')

/* ---------- a TransMilenio in three sections, 860 x 200, heading right ---------- */
const glass = (x, n) => each(n, (i) => rect(INK, x + i * 46, 48, 41, 54, .6) + shape('#ffffff22', `M${x + i * 46 + 8} 50h14l-14 48h-6z`))
const tire = (x) => dot(INK, x, 172, 24) + dot(RED, x, 172, 13) + dot(INK, x, 172, 4)
export const BUS = { w: 860, h: 200, art: () => rect(RED, 6, 24, 262, 146) + rect(RED, 304, 24, 246, 146) + rect(RED, 586, 24, 200, 146) + poly(YELLOW, [[6, 24], [62, 24], [62, 170], [6, 170]]) + poly(YELLOW, [[740, 24], [832, 24], [850, 60], [854, 170], [740, 170]])
  + [264, 546].map((x) => rect(STONE, x, 28, 44, 138, .5) + each(5, (i) => rect('#a9a599', x + 5 + i * 8, 30, 3, 134, .2))).join('')
  + [40, 330, 620].map((x) => rect(YELLOW, x, 15, 90, 10, .5)).join('') + glass(20, 5) + glass(314, 5) + glass(594, 3) + rect(INK, 740, 46, 46, 116, .5) + rect(YELLOW, 761.5, 46, 3, 116, .1) + poly(INK, [[796, 46], [836, 46], [846, 66], [849, 112], [796, 112]], .5)
  + rect(YELLOW, 6, 138, 734, 6, .3) + [[166, 112], [428, 112], [664, 112]].map(([x]) => word('TransMilenio', x, 131, 27, WHITE)).join('') + rect(DARKRED, 62, 158, 678, 12, .4) + dot(WHITE, 843, 140, 7)
  + [96, 226, 350, 508, 636, 800].map(tire).join('') }

/* ---------- the flag: yellow for half of it, then blue, then red ---------- */
const wave = (k) => { const x = (a) => `C40 ${a - k} 70 ${a + k} 110 ${a}`; const band = (a, b) => `M0 ${a}${x(a)}V${b}C70 ${b + k} 40 ${b - k} 0 ${b}z`; return [band(14, 52), band(51, 70), band(69, 88)] }
export const FLAG = { w: 116, h: 470, art: (still) => rect(INK, 0, 2, 5, 468, .3) + dot(YELLOW, 3, 5, 5) + `<g transform="translate(5 0)">${wave(12).map((d, i) => `<path fill="${[AMBER, BLUE, RED][i]}" d="${d}">${still ? '' : `<animate attributeName="d" dur="2.8s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" values="${d};${wave(-12)[i]};${d}"/>`}</path>`).join('')}</g>` }
