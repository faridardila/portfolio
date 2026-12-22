// The three houses of the Wins street: yellow, blue and red, like the flag. Each one wears a rosette with its place, or a star.
import { BLUE, DARKRED, INK, NAVY, RED, WHITE, YELLOW, balcony, door, flowers, poly, roof, surround, wall } from '../rejas/houses.js'

const petals = Array.from({ length: 32 }, (_, i) => { const a = i / 32 * Math.PI * 2, r = i % 2 ? 41 : 49; return [Math.cos(a) * r, Math.sin(a) * r] })
const rosette = (y, place, color, tails, size) => `<g transform="translate(170 ${y})">${poly(tails, [[-30, 26], [-4, 34], [-16, 84], [-26, 70], [-42, 76]], .6)}${poly(tails, [[30, 26], [4, 34], [16, 84], [26, 70], [42, 76]], .6)}${poly(color, petals, .5)}<circle r="33" fill="${WHITE}"/>${place ? `<text y="${size * .35}" text-anchor="middle" font-family="Overpass" font-weight="700" font-size="${size}" fill="${INK}">${place}</text>` : poly(RED, star, .4)}</g>`
const star = Array.from({ length: 10 }, (_, i) => { const a = (i / 5 - .5) * Math.PI, r = i % 2 ? 10 : 24; return [Math.cos(a) * r, Math.sin(a) * r + 2] })
const bunting = (y, colors) => Array.from({ length: 11 }, (_, i) => poly(colors[i % colors.length], [[14 + i * 28.5, y], [40 + i * 28.5, y], [27 + i * 28.5, y + 28]], .6)).join('')
// Upper floor with two doors, so the rosette hangs between them.
const twoDoors = (color, frame, petal, heart) => [30, 238].map((x) => door(x, 112, 72, 128, color, frame)).join('') + balcony(184, 52, color) + [66, 274].map((x) => flowers(x, 162, .74, petal, heart)).join('')

export const WINS = [
  { name: 'Professionals Championship', sign: 'Professionals', lang: 'en', scene: 'professionals', picture: 'professionals.webp', design: 'butterfly', version: 1, bars: BLUE, glass: '#dfe6f5', y: 306, art: () =>
    wall(YELLOW, 84, BLUE, 52) + twoDoors(BLUE, WHITE, RED) + bunting(250, [YELLOW, BLUE, RED].slice(1)) + surround(WHITE, 306) + rosette(158, 2, RED, BLUE, 46) + roof(16, 88, BLUE) },
  { name: '1C International Programming Contest', sign: '1C Contest', lang: 'en', scene: 'contest', picture: 'contest.webp', design: 'panels', version: 1, bars: WHITE, glass: '#0b1b47', y: 306, art: () =>
    wall(BLUE, 150, NAVY, 52) + surround(WHITE, 306) + rosette(222, 230, YELLOW, RED, 32) + [62, 278].map((x) => flowers(x, 262, .9, YELLOW, RED)).join('') + roof(58, 154, WHITE) },
  { name: 'Innova-TIC Hackathon', sign: 'Innova-TIC', lang: 'en', scene: 'hackathon', picture: 'hackathon.webp', design: 'garden', version: 1, bars: WHITE, glass: '#2a0c0e', y: 306, art: () =>
    wall(RED, 84, DARKRED, 52) + twoDoors(WHITE, DARKRED, YELLOW, RED) + bunting(250, [YELLOW, WHITE]) + surround(WHITE, 306) + rosette(158, null, YELLOW, BLUE) + roof(16, 88, WHITE) },
]
