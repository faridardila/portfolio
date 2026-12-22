// The three houses of the Wins street: yellow, blue and red, like the flag. Each one wears a rosette with its place, or a star.
import { BLUE, DARKRED, INK, NAVY, RED, WHITE, YELLOW, poly, surround } from './rejas/houses.js'
import { barrio } from './edificios.js'

const petals = Array.from({ length: 32 }, (_, i) => { const a = i / 32 * Math.PI * 2, r = i % 2 ? 41 : 49; return [Math.cos(a) * r, Math.sin(a) * r] })
const rosette = (y, place, color, tails, size) => `<g transform="translate(170 ${y}) scale(.92)">${poly(tails, [[-30, 26], [-4, 34], [-16, 84], [-26, 70], [-42, 76]], .6)}${poly(tails, [[30, 26], [4, 34], [16, 84], [26, 70], [42, 76]], .6)}${poly(color, petals, .5)}<circle r="33" fill="${WHITE}"/>${place ? `<text y="${size * .35}" text-anchor="middle" font-family="Overpass" font-weight="700" font-size="${size}" fill="${INK}">${place}</text>` : poly(RED, star, .4)}</g>`
const star = Array.from({ length: 10 }, (_, i) => { const a = (i / 5 - .5) * Math.PI, r = i % 2 ? 10 : 24; return [Math.cos(a) * r, Math.sin(a) * r + 2] })

export const WINS = [
  { name: 'Professionals Championship', sign: 'Professionals', lang: 'en', scene: 'professionals', picture: 'ciudad/professionals.webp', design: 'butterfly', version: 1, bars: BLUE, glass: '#dfe6f5', y: 306, art: () =>
    barrio({ color: YELLOW, base: BLUE }) + surround(WHITE, 306) + rosette(166, 2, RED, BLUE, 46) },
  { name: '1C International Programming Contest', sign: '1C Contest', lang: 'en', scene: 'contest', picture: 'ciudad/contest.webp', design: 'panels', version: 1, bars: WHITE, glass: '#0b1b47', y: 306, art: () =>
    barrio({ color: BLUE, base: NAVY, room: 40 }) + surround(WHITE, 306) + rosette(166, 230, YELLOW, RED, 32) },
  { name: 'Innova-TIC Hackathon', sign: 'Innova-TIC', lang: 'en', scene: 'hackathon', picture: 'ciudad/hackathon.webp', design: 'garden', version: 1, bars: WHITE, glass: '#2a0c0e', y: 306, art: () =>
    barrio({ color: RED, base: DARKRED }) + surround(WHITE, 306) + rosette(166, null, YELLOW, BLUE) },
]
