// The two houses of the Experience street. They have the same parts as the project houses.
import { DARKRED, DEEP, INK, RED, STONE, TEAL, WHITE, fern, roof, surround, upper, wall } from '../rejas/houses.js'

// A white road sign with black capitals names the house.
const plaque = (y, w, t) => `<rect x="${170 - w / 2}" y="${y - 4}" width="${w}" height="40" rx="5" fill="${WHITE}"/><rect x="${173.5 - w / 2}" y="${y - .5}" width="${w - 7}" height="33" rx="3" fill="none" stroke="${INK}" stroke-width="2"/><text transform="translate(170 ${y + 26}) scale(.84 1)" text-anchor="middle" font-family="Overpass" font-weight="700" font-size="29" letter-spacing="1" fill="${INK}">${t.toUpperCase()}</text>`

export const JOBS = [
  { name: 'UIFCE', scene: 'uifce', picture: 'uifce.svg', design: 'lyre', version: 1, bars: WHITE, glass: '#0c2f2b', y: 318, art: () =>
    wall(WHITE, 84, DEEP, 44) + upper(DEEP, STONE, RED) + surround(DEEP, 318) + plaque(262, 170, 'UIFCE') + roof(16, 88, DEEP) },
  { name: 'Cewas Latinoamérica', scene: 'cewas', picture: 'cewas.svg', design: 'garden', version: 0, bars: INK, glass: STONE, y: 284, art: () =>
    wall(RED, 160, DARKRED) + surround(WHITE, 284) + plaque(212, 190, 'Cewas') + roof(74, 166, WHITE) + fern(290, 604, .9, TEAL) },
]
