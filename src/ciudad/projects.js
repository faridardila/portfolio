// The four houses of the Projects street, painted like those of La Candelaria.
import { BLUE, DARKRED, DEEP, INK, NAVY, RED, WHITE, YELLOW, surround } from './rejas/houses.js'
import { candelaria } from './edificios.js'

export const HOUSES = [
  { name: 'Ventanilla Social', scene: 'ventanilla', design: 'butterfly', bars: WHITE, glass: '#2a0c0e', y: 318, art: () =>
    candelaria({ color: RED, base: DARKRED, top: 44, arched: true }) + surround(WHITE, 318) },
  { name: 'Senselife', scene: 'senselife', design: 'lyre', bars: INK, glass: '#b9c6e6', y: 318, art: () =>
    candelaria({ color: BLUE, base: NAVY, top: 24 }) + surround(WHITE, 318) },
  { name: 'Aquanova', scene: 'aquanova', design: 'garden', bars: WHITE, glass: '#0c2f2b', y: 318, art: () =>
    candelaria({ color: WHITE, base: DEEP, trim: DEEP, top: 40, arched: true, inside: '#e9e4d6' }) + surround(DEEP, 318) },
  { name: 'PosYa!', scene: 'posya', design: 'panels', bars: INK, glass: '#5a1215', y: 318, art: () =>
    candelaria({ color: YELLOW, base: RED, trim: RED, top: 24, inside: WHITE }) + surround(WHITE, 318) },
]
