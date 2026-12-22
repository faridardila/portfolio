// Every street has its own kind of building, all of them from Bogotá: the painted houses of La Candelaria, a brick house of
// Teusaquillo, brick towers and the family houses of the barrios. They stand in a 340 x 600 box; only the towers rise above it.
import { CLAY, EARTH, INK, MIST, STONE, WHITE, YELLOW, cut, poly, rect, roof } from './rejas/houses.js'

const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
const line = (c, w, d) => `<path fill="none" stroke="${c}" stroke-width="${w}" d="${d}"/>`
const WOOD = '#5a2f1c', CREAM = '#efdfb0', OCHRE = '#b98f2f'
const brick = (c, x0, x1, y0, y1) => each(Math.floor((y1 - y0) / 22), (r) => each(Math.floor((x1 - x0) / 44), (i) => (i * 7 + r * 5) % 4 ? '' : rect(c, x0 + 6 + i * 44 + r % 2 * 16, y0 + 7 + r * 22, 22, 7, .4)))

/* ---------- La Candelaria: a parapet with diamonds, a cornice, and tall doors with a balustrade ---------- */
export const candelaria = ({ color, base, trim = WHITE, top = 30, arched, inside = WOOD }) => {
  const y = top + 82, h = 236 - y
  return rect(color, 6, top, 328, 600 - top) + rect(base, 6, 552, 328, 48)
    + rect(trim, -2, top - 8, 344, 12) + [2, 98, 226, 322].map((x) => rect(trim, x, top, 16, 42, .5)).join('') + each(7, (i) => poly(trim, [[122 + i * 16, top + 22], [130 + i * 16, top + 10], [138 + i * 16, top + 22], [130 + i * 16, top + 34]], .3))
    + rect(trim, -8, top + 40, 356, 13) + each(17, (i) => rect(trim, 4 + i * 20, top + 52, 9, 8, .3))
    + [40, 142, 244].map((x) => (arched ? `<path fill="${trim}" d="M${x - 9} ${y + 6}a37 26 0 0 1 74 0z"/>` : rect(trim, x - 12, y - 14, 80, 9, .5))
      + rect(trim, x - 9, y, 74, h + 6, .6) + rect(inside, x, y + 8, 56, h - 4, .4) + line(trim, 2, `M${x + 28} ${y + 8}V${y + h - 34}M${x + 14} ${y + 8}V${y + h - 34}M${x + 42} ${y + 8}V${y + h - 34}M${x} ${y + 34}h56`)
      + rect(trim, x - 4, y + h - 40, 64, 7, .4) + each(5, (i) => rect(trim, x + 2 + i * 11.6, y + h - 34, 6, 34, .3))).join('')
    + rect(trim, -4, 242, 348, 12)
}

/* ---------- Teusaquillo: brick under clay tiles, frames of cream stone, a chimney and a gable ---------- */
const framed = (x, y, w, h) => rect(CREAM, x - 9, y - 9, w + 18, h + 18, .7) + rect(INK, x, y, w, h, .4) + line('#8b867b', 2, `M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`)
const battlements = (y, x0 = -2, x1 = 342) => rect(CREAM, x0, y, x1 - x0, 34, .7) + each(Math.floor((x1 - x0 + 14) / 30), (i) => rect(CREAM, x0 + i * 30, y - 12, 16, 16, .5))
export const teusaquillo = () => `<g transform="translate(-6 0)">${roof(34, 140, EARTH, 78, 15)}</g>` + rect(CLAY, 6, 136, 328, 464) + battlements(126, -2, 160)
  + rect(EARTH, 66, 10, 38, 128) + [0, 1, 2].map((i) => rect(CLAY, 66, 26 + i * 16, 38, 5, .3)).join('') + rect(EARTH, 60, 4, 50, 10)
  + poly(CLAY, [[152, 160], [152, 122], [240, 20], [328, 122], [328, 160]], .6) + `<polyline fill="none" stroke="${EARTH}" stroke-width="13" stroke-linejoin="round" points="${cut([[144, 130], [240, 16], [336, 130]], .5)}"/>`
  + brick(EARTH, 160, 330, 118, 210) + brick(EARTH, 6, 150, 162, 210) + brick(EARTH, 6, 330, 270, 580) + framed(54, 172, 58, 32) + framed(214, 82, 52, 56) + rect(CREAM, 6, 566, 328, 34)
export const brickBase = (color = CLAY) => rect(color, 6, 84, 328, 516) + brick(EARTH, 6, 330, 98, 580) + rect(CREAM, 6, 566, 328, 34) + battlements(66)

/* ---------- towers: brick, a column of white balconies and a stripe of ochre. `top` lies above the box, so it is negative ---------- */
export const tower = ({ base, glass, top, to }) => {
  const floors = Math.floor((to - top - 24) / 42), y = (f) => top + 24 + f * 42
  return [40, 236].map((x) => rect(WHITE, x, top - 30, 64, 32)).join('') + rect(OCHRE, 146, top - 44, 48, 60)
    + rect(CLAY, 6, top, 328, 600 - top) + rect(base, 6, 552, 328, 48) + rect(EARTH, 0, top - 6, 340, 12)
    + rect(OCHRE, 150, top - 2, 40, to - top) + [108, 194].map((x) => rect(EARTH, x, top + 8, 38, to - top - 10, .4)).join('')
    + each(floors, (f) => [108, 194].map((x) => rect((f * 3 + x) % 5 ? glass : YELLOW, x + 5, y(f), 28, 20, .3) + rect(WHITE, x - 3, y(f) + 18, 44, 13, .4)).join('')
      + [22, 64, 246, 288].map((x, i) => rect(WHITE, x - 3, y(f) - 3, 32, 28, .4) + rect((f * 5 + i * 3) % 7 < 2 ? YELLOW : glass, x, y(f), 26, 22, .3)).join(''))
}

/* ---------- the barrio: a glazed terrace on top, white slabs, and panels of stucco with little trees ---------- */
const stucco = (x, y) => rect(WHITE, x, y, 54, 26, .5) + [12, 27, 42].map((dx) => `<circle cx="${x + dx}" cy="${y + 9}" r="4.6" fill="none" stroke="${INK}" stroke-width="1.6"/>` + line(INK, 1.6, `M${x + dx} ${y + 13}v9`)).join('')
const barred = (x, y, w, h) => rect(WHITE, x - 6, y - 6, w + 12, h + 12, .5) + rect(MIST, x, y, w, h, .3) + line(WHITE, 3, each(Math.floor(w / 13) - 1, (i) => `M${x + (i + 1) * 13} ${y}v${h}`) + `M${x} ${y + h / 2}h${w}`)
export const barrio = ({ color, base, room = 226 }) => rect(base, room, 6, 84, 60) + rect(WHITE, room - 6, 0, 96, 10) + rect(INK, room + 28, 22, 24, 28, .3)
  + line(WHITE, 4, `M14 20H${room}` + each(Math.floor((room - 14) / 18), (i) => `M${16 + i * 18} 20v30`))
  + rect(WHITE, -4, 46, 348, 12) + rect(STONE, 6, 56, 328, 60) + each(6, (i) => rect(i % 3 === 1 ? WHITE : MIST, 14 + i * 53, 62, 45, 48, .3)) + rect(WHITE, -10, 110, 360, 14)
  + rect(color, 0, 122, 340, 112) + [18, 238].map((x) => barred(x, 144, 84, 62)).join('') + rect(WHITE, -6, 230, 352, 12)
  + rect(color, 6, 240, 328, 360) + rect(base, 6, 542, 328, 58) + [36, 143, 250].map((x) => stucco(x, 558)).join('')
