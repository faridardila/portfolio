// The two houses of the Experience street. They have the same parts as the project houses.
import { DARKRED, DEEP, INK, RED, STONE, TEAL, WHITE, fern, plaque, roof, surround, upper, wall } from './rejas/houses.js'

export const JOBS = [
  { name: 'UIFCE', scene: 'uifce', picture: 'ciudad/uifce.svg', design: 'lyre', version: 1, bars: WHITE, glass: '#0c2f2b', y: 318, art: () =>
    wall(WHITE, 84, DEEP, 44) + upper(DEEP, STONE, RED) + surround(DEEP, 318) + plaque(262, 170, 'UIFCE') + roof(16, 88, DEEP) },
  { name: 'Cewas Latinoamérica', scene: 'cewas', picture: 'ciudad/cewas.svg', design: 'garden', version: 0, bars: INK, glass: STONE, y: 284, art: () =>
    wall(RED, 160, DARKRED) + surround(WHITE, 284) + plaque(212, 190, 'Cewas') + roof(74, 166, WHITE) + fern(290, 604, .9, TEAL) },
]
