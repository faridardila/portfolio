// The last house. It has a door instead of a window, and Farid is behind it.
import { BLUE, CLAY, DEEP, EARTH, INK, MIST, NAVY, RED, STONE, TEAL, WHITE, YELLOW, flowers, poly, rect, roof, wall } from '../rejas/houses.js'

// The opening is 140 x 318, with a cut arch on top.
const ARCH = [[0, 318], [0, 58], [20, 20], [70, 0], [120, 20], [140, 58], [140, 318]]
const points = (pts) => pts.map((p) => p.join()).join(' ')
const leaf = (x) => `<g fill="none" stroke="${WHITE}" stroke-width="3"><rect x="${x}" y="70" width="42" height="84"/><rect x="${x}" y="178" width="42" height="116"/></g>`

export const CONTACT = {
  name: 'Contact', scene: 'contacto', y: 282, bars: WHITE, glass: NAVY, picture: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E',
  art: () => wall(WHITE, 176, BLUE) + poly(EARTH, [[86, 600], [86, 336], [108, 290], [170, 264], [232, 290], [254, 336], [254, 600]])
    + flowers(44, 340, .95, RED) + flowers(44, 440, .95, YELLOW, RED) + flowers(296, 340, .95, YELLOW, RED) + rect(STONE, 278, 424, 36, 54) + `<circle cx="296" cy="451" r="9" fill="${RED}"/>` + roof(84, 180, BLUE),
  // Two leaves that open outwards, where the other houses have bars.
  shut: () => `<polygon points="${points(ARCH)}" fill="${BLUE}"/>${leaf(14)}${leaf(84)}<rect x="69" width="2" height="318" fill="${INK}"/><circle cx="60" cy="172" r="6" fill="${YELLOW}"/><circle cx="80" cy="172" r="6" fill="${YELLOW}"/>`,
  close(win) {
    for (const side of ['l', 'r']) {
      const id = `hoja-${win.dataset.i}-${side}`
      win.querySelector(`.leaf.${side}`).innerHTML = `<svg viewBox="0 0 140 318" preserveAspectRatio="none"><clipPath id="${id}"><rect x="${side === 'l' ? 0 : 70}" width="70" height="318"/></clipPath><g clip-path="url(#${id})">${CONTACT.shut()}</g></svg>`
    }
  },
  // A bright hall, Farid, and the lower half of a split door with a letter on it.
  inside: () => `<svg viewBox="0 0 140 318" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${rect(YELLOW, -4, -4, 148, 326)}${rect(MIST, -4, 150, 148, 172)}
    <path stroke="${INK}" stroke-width="2" d="M70 0V30"/>${poly(CLAY, [[52, 50], [60, 30], [80, 30], [88, 50]], .5)}<circle cx="70" cy="52" r="6" fill="${WHITE}"/>
    <g class="yo"><image href="../img/portrait.webp" x="-4" y="70" width="148" height="194"/></g>
    ${rect(TEAL, -4, 226, 148, 96)}${rect(DEEP, -4, 218, 148, 11)}<path fill="none" stroke="${DEEP}" stroke-width="3" d="M12 242h116v64H12z"/>
    <g class="carta">${rect(WHITE, 44, 254, 52, 36, .5)}<path fill="none" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" d="M44 254L70 276L96 254"/><circle cx="70" cy="277" r="6" fill="${RED}"/></g></svg>`,
}
const EMAIL = 'faridardila22@gmail.com'
export const card = (t, cv) => `<h2>${t.talk}</h2><div class="correo"><a href="mailto:${EMAIL}">${EMAIL}</a><button class="boton copiar" type="button" data-copy="${EMAIL}" data-done="${t.copied}">${t.copy}</button><span class="sr" role="status"></span></div>
  <div class="acciones"><a class="boton" href="https://www.linkedin.com/in/faridardila/" target="_blank" rel="noopener" aria-describedby="pestana">LinkedIn</a><a class="boton" href="https://github.com/faridardila" target="_blank" rel="noopener" aria-describedby="pestana">GitHub</a><a class="boton" href="https://faridardila.github.io/portfolio/cv2.pdf" target="_blank" rel="noopener" aria-describedby="pestana">${cv}</a></div>`
