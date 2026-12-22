// The two brick towers of the Experience street.
import { DARKRED, DEEP, INK, STONE, TEAL, WHITE, fern, plaque, surround } from './rejas/houses.js'
import { tower } from './edificios.js'

export const JOBS = [
  { name: 'UIFCE', scene: 'uifce', picture: 'ciudad/uifce.svg', design: 'lyre', version: 1, bars: WHITE, glass: '#0c2f2b', y: 318, art: () =>
    tower({ base: DEEP, glass: DEEP, top: -82, to: 256 }) + surround(WHITE, 318) + plaque(262, 170, 'UIFCE') },
  { name: 'Cewas Latinoamérica', scene: 'cewas', picture: 'ciudad/cewas.svg', design: 'garden', version: 0, bars: INK, glass: STONE, y: 284, art: () =>
    tower({ base: DARKRED, glass: INK, top: -4, to: 210 }) + surround(WHITE, 284) + plaque(216, 190, 'Cewas') + fern(290, 604, .9, TEAL) },
]
