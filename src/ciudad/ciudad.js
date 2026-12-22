// Ten paper pieces spell FARID. Scrolling turns them into a street in Bogotá, then walks along it.
import { DESIGNS, path } from './rejas/bars.js'
import { BLUE, CLAY, DEEP, EARTH, INK, MIST, RED, SIGN, STONE, TEAL, WHITE, YELLOW, balcony, door, flowers, hang, houseHTML, poly, rect, rnd, shut } from './rejas/houses.js'
import { brickBase } from './edificios.js'
import { closed, opened } from './back.js'
import { BUS, FLAG, SHOPS, SKYLINE, BACK, BENCH, SNEAKERS, WIRES, decorate, nameplate, pale, pylon } from './barrio.js'
import { CONTACT } from './contact.js'
import { JOBS } from './jobs.js'
import { HOUSES } from './projects.js'
import { TEXTS } from './texts.js'
import { WINS } from './wins.js'
import { WORK } from './work.js'
import { enter, setUpRoom } from './room.js'
const $ = (s) => document.querySelector(s)
const still = matchMedia('(prefers-reduced-motion: reduce)')

/* ---------- façades, drawn in a 340 x 600 box that stands on its bottom edge ---------- */
const bars = (design, version, color, glass, x, y, w = 270, h = 210) => `<g transform="translate(${x} ${y}) scale(${w / 270} ${h / 210})"><path fill="${glass}" d="M0 0h270v210H0z"/><g fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round"><path d="M0 0h270v210H0zM135 0v210"/>${DESIGNS[design](rnd, version).map((p) => `<path d="${path(p)}"${p.piece === 'spear' ? ` fill="${color}"` : p.piece === 'collar' ? ' stroke-width="9"' : p.piece === 'twist' ? ' stroke-width="2.6"' : ''}/>`).join('')}</g></g>`
const built = (h) => h.art() + (h.shut ? `<g transform="translate(100 ${h.y})">${h.shut()}</g>` : bars(h.design, h.version ?? 0, h.bars, h.glass, 35, h.y))
// A house with something behind its window: a click brings the camera closer.
const visit = (h) => ({ key: h.scene, name: h.name, art: () => built(h), href: `#casa-${h.scene}` })
// Each letter is a window that turns the page into its language.
const greeting = (x, y, t, color, bg, lang) => `<a href="#" data-lang="${lang}" aria-label="${TEXTS[lang].lang}">` + rect(WHITE, x - 7, y - 7, 98, 114) + rect(bg, x, y, 84, 100) + `<text x="${x + 42}" y="${y + 72}" text-anchor="middle" font-family="Rethink" font-weight="800" font-size="62" fill="${color}">${t === 'Ğ' ? 'G' : t}</text>` + (t === 'Ğ' ? `<path fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" d="M${x + 31} ${y + 11}q11 15 22 0"/>` : '') + '</a>'

const ART = {
  idiomas: () => brickBase() + greeting(28, 118, 'Ñ', RED, YELLOW, 'es') + greeting(128, 118, 'W', WHITE, BLUE, 'en') + greeting(228, 118, 'Ç', WHITE, RED, 'fr') + balcony(236, 40, WHITE)
    + greeting(28, 334, 'È', WHITE, DEEP, 'it') + greeting(128, 334, 'Ğ', INK, YELLOW, 'tr') + [70, 170].map((x) => flowers(x, 458, .8, RED)).join('') + door(228, 334, 84, 266, DEEP, WHITE)
    + rect(WHITE, 24, 474, 188, 100) + `<rect x="30" y="480" width="176" height="88" rx="3" fill="none" stroke="${INK}" stroke-width="2.5"/><text class="cambia" text-anchor="middle" font-family="Overpass" font-weight="700" font-size="34" fill="${INK}"><tspan x="118" y="518"></tspan><tspan x="118" y="555"></tspan></text>`, // the sign explains the windows
}
// Behind the painted houses rises the striped spire of the church of El Carmen.
const LANDMARKS = [
  { group: 0, house: 1, art: () => rect(WHITE, -40, -700, 80, 700) + [0, 1, 2, 3, 4, 5].map((i) => rect(RED, -40, -690 + i * 22, 80, 10, .4)).join('') + rect(WHITE, -48, -708, 96, 14) + `<circle cy="-662" r="20" fill="${WHITE}"/><path stroke="${INK}" stroke-width="3" fill="none" d="M0 -674V-662L8 -657"/>`
    + poly(WHITE, [[-36, -706], [0, -860], [36, -706]]) + [-17, 9].map((x) => poly(RED, [[x, -708], [x * .2, -840], [x + 9, -708]], .3)).join('') + rect(INK, -1.5, -888, 3, 32, .2) + rect(INK, -8, -879, 16, 3, .2) },
]
for (const h of [...HOUSES, WORK, ...JOBS, ...WINS, CONTACT]) h.art = decorate(h, h.art)
// Some houses share a wall, others leave room for a tree and a look at the avenue behind. In house widths, like all distances here.
const WALL = -12 / 340
const G = [
  { id: 'proyectos', next: [WALL, .55, WALL], visits: HOUSES, houses: HOUSES.map(visit) },
  { id: 'taller', next: [WALL], visits: [WORK], houses: [visit(WORK), { key: 'idiomas', art: ART.idiomas }] },
  { id: 'experiencia', next: [.5], visits: JOBS, houses: JOBS.map(visit) },
  { id: 'logros', next: [WALL, .5], visits: WINS, houses: WINS.map(visit) },
  { id: 'contacto', visits: [CONTACT], houses: [visit(CONTACT)] },
]
for (const g of G) g.houses.reduce((at, h, i) => (h.at = at) + 1 + (g.next?.[i] ?? 0), 0)
const EDGE = .5, POST = .2 // at the start, and before a street
// Between one street and the next: how wide, and what stands there, measured from the last house.
const GAPS = [
  { w: 2.42, palm: .24, shop: ['tienda', .62] },
  { w: 2.1, palm: .27, shop: ['panaderia', .5], guayacan: 1.68 },
  { w: 2.1, guayacan: .27, shop: ['bicicletas', .5], palm: 1.72 },
  { w: 1.9, palm: .15, guayacan: .42 },
  { palm: .26, guayacan: .53 },
]
const FADED = .5 // nobody can go into the shops: they stand across the avenue, behind the bus, and they are paler than the houses
const PACE = .75 // how much scrolling a step along the street takes

/* ---------- outlines that can turn into one another: always N points, clockwise from the top left ---------- */
const N = 64
function resample(pts) {
  const seg = pts.map((p, i) => Math.hypot(pts[(i + 1) % pts.length][0] - p[0], pts[(i + 1) % pts.length][1] - p[1])), total = seg.reduce((a, b) => a + b)
  const out = []
  for (let k = 0, i = 0, run = 0; k < N; k++) {
    const d = total * k / N
    while (run + seg[i] < d) run += seg[i++]
    const t = (d - run) / (seg[i] || 1), a = pts[i], b = pts[(i + 1) % pts.length]
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
  }
  const x = Math.min(...out.map((p) => p[0])), y = Math.min(...out.map((p) => p[1]))
  const first = out.reduce((best, p, i) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(out[best][0] - x, out[best][1] - y) ? i : best), 0)
  return [...out.slice(first), ...out.slice(0, first)]
}
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
const arc = (cx, cy, rx, ry, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] })
const SHAPES = {
  rect: ([x, y, w, h]) => box(x, y, w, h),
  arch: ([x, y, w, h]) => [...arc(x + w / 2, y + h * .48, w / 2, h * .48, 180, 360), [x + w, y + h], [x, y + h]],
  half: ([x, y, w, h]) => [[x, y], ...arc(x + w * .08, y + h / 2, w * .92, h / 2, -90, 90), [x, y + h]],
  disc: ([x, y, w, h]) => arc(x + w / 2, y + h / 2, w / 2, h / 2, 0, 350),
  leg: ([x, y, w, h]) => [[x, y], [x + w * .58, y], [x + w, y + h], [x + w * .44, y + h]],
}

// Letters as [x, y, width, height], and what each piece becomes. World pieces stand in the street and move with it.
const STAGE = { wide: [106.5, 34, 6], tall: [82, 90, 14] }
const PIECES = [
  { to: 'sun', shape: 'disc', color: WHITE, wide: [74.4, 0, 9.2, 9.2], tall: [35.2, 50, 11.6, 11.6], at: .3 },
  { to: 'farHill', shape: 'half', color: TEAL, end: MIST, wide: [59, 0, 12.5, 18.5], tall: [10.5, 50, 16, 22], at: 0 },
  { to: 'nearHill', shape: 'leg', color: TEAL, wide: [58.5, 16.5, 14.5, 17.5], tall: [10, 69.5, 18, 20.5], at: .06 },
  { to: 'aquanova', shape: 'half', color: RED, end: WHITE, wide: [85.5, 0, 21, 34], tall: [54, 50, 26, 40], at: .2, world: true },
  { to: 'taller', shape: 'rect', color: TEAL, end: CLAY, wide: [52.5, 0, 8, 34], tall: [2, 50, 10, 40], at: .28, world: true },
  { to: 'ventanilla', shape: 'arch', color: RED, wide: [22, 3, 28, 31], tall: [36, 0, 44, 44], at: .12, world: true },
  { to: 'posya', shape: 'rect', color: INK, end: YELLOW, wide: [0, 0, 8, 34], tall: [2, 0, 11, 44], at: .24, world: true },
  { to: 'post', shape: 'rect', color: INK, wide: [75, 11, 8, 23], tall: [36, 63, 10, 27], at: .34, world: true },
  { to: 'bench', shape: 'rect', color: INK, end: DEEP, wide: [6.5, 13, 9.5, 8], tall: [11, 17, 13, 10], at: .32, world: true },
  { to: 'road', shape: 'rect', color: INK, end: '#4b4640', wide: [6.5, 0, 13.5, 8.6], tall: [11, 0, 18, 11], at: .08 },
]
const BODY = { // the plain wall of each house, before its details appear
  ventanilla: box(6, 44, 328, 556), aquanova: box(6, 40, 328, 560), posya: box(6, 24, 328, 576), taller: box(6, 140, 328, 460),
}

/* ---------- build the drawing once ---------- */
const svg = $('#lienzo')
const wobble = PIECES.map(() => Array.from({ length: N }, () => [(rnd() - .5) * 2.4, (rnd() - .5) * 2.4]))
const piece = (i) => `<polygon class="papel" data-piece="${i}"/>`
const all = G.flatMap((g) => g.houses)
// A wax palm, the national tree, and a guayacán in bloom.
const palm = () => rect(STONE, -6, -440, 12, 440, .8) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => rect(EARTH, -6, -46 - i * 44, 12, 3, .3)).join('') + [-118, -84, -50, -18, 18, 50, 84, 118].map((a, i) => `<path fill="${DEEP}" transform="translate(0 -436) rotate(${a})" d="M0 6C-17 -28 -15 -84 0 -124C15 -84 17 -28 0 6z"/>`).join('')
const guayacan = () => rect(EARTH, -8, -140, 16, 140) + poly(EARTH, [[-4, -120], [4, -128], [44, -176], [36, -182]], .5) + [[-46, -164, 40], [42, -170, 42], [-22, -216, 42], [28, -224, 38], [0, -168, 44]].map(([x, y, q]) => poly(YELLOW, Array.from({ length: 11 }, (_, k) => [x + Math.cos(k * .571) * q, y + Math.sin(k * .571) * q]), 3)).join('')
  + [[-58, -178], [-34, -148], [-30, -232], [4, -206], [38, -238], [54, -178], [20, -156], [-8, -174]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${CLAY}"/>`).join('')
// Trees in the gaps, and one wherever two houses of a street leave room.
const TREES = [...GAPS.flatMap((q, i) => ['palm', 'guayacan'].filter((k) => q[k]).map((k) => ({ k, x: () => G[i].x1 + q[k] * w }))),
  ...G.flatMap((g) => g.houses.filter((h, i) => g.next?.[i] > 0).map((h, i) => ({ k: g.id === 'experiencia' ? 'palm' : 'guayacan', x: () => h.x + w * (1 + g.next.find((n) => n > 0) / 2) })))]
// Posts of the power line along the avenue, where a gap lets them show.
const PYLONS = [() => -w * .3, () => G[0].houses[2].x - w * .07, () => G[0].x1 + w * 1.74, () => G[1].x1 + w * .1, () => G[2].houses[1].x - w * .07, () => G[2].x1 + w * 1.56, () => G[3].houses[2].x - w * .07, () => G[3].x1 + w * 1.1, () => G[4].x1 + w * .8, () => streetW + w * 2]
const shops = GAPS.flatMap((q, i) => (q.shop ? [{ key: q.shop[0], x: () => G[i].x1 + q.shop[1] * w }] : []))
// A street lamp that also carries a green road sign: capitals, a white line inside the edge, an arrow to the houses.
const signs = G.map((g, i) => `<g class="poste">${i === 1 ? '' : `<rect class="palo" fill="${INK}"/>`}<g class="farol papel"><circle r="7" fill="${INK}"/><path fill="none" stroke="${INK}" stroke-width="4" d="M0 22H-30V32"/><path fill="${INK}" d="M-40 32h20l5 12h-30z"/><path fill="${YELLOW}" d="M-43 44h26l-5 24h-16z"/><path fill="${INK}" d="M-39 68h18v5h-18z"/></g>
  <g class="senal papel"><rect class="lamina" height="60" rx="7" fill="${SIGN}"/><rect class="filo" x="4" y="4" height="52" rx="4" fill="none" stroke="${WHITE}" stroke-width="2.5"/>
  <text class="calle" transform="translate(18 42.5) scale(.84 1)" fill="${WHITE}" font-family="Overpass" font-weight="700" font-size="36" letter-spacing="1.5"></text><path class="flecha" fill="${WHITE}" d="M-15 -6H0V-15L16 0L0 15V6H-15z"/></g></g>`).join('')
// Monserrate: the white sanctuary on the hill, its bell tower and the trees around it.
const MONSERRATE = (() => {
  const shape = (c, d) => `<path fill="${c}" d="${d}"/>`, arch = (x, y, w, h) => shape(INK, `M${x - w / 2} ${y}v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`)
  const bush = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`, cypress = (x, h) => shape(DEEP, `M${x - 5} 4C${x - 7} ${-h * .4} ${x - 2} ${-h * .8} ${x} ${-h}C${x + 2} ${-h * .8} ${x + 7} ${-h * .4} ${x + 5} 4z`)
  return cypress(-44, 34) + cypress(45, 28) + shape(WHITE, 'M-36 4V-20H36V4z') + shape(CLAY, 'M-39 -19L-33 -28H33L39 -19z') + [-29, -20, 20, 29].map((x) => arch(x, -5, 5, 10)).join('')
    + shape(WHITE, 'M-15 4V-32L0 -43L15 -32V4z') + shape(CLAY, 'M-18 -30L0 -44L18 -30L16 -27L0 -39L-16 -27z')
    + shape(WHITE, 'M-9 -28V-62H9V-28z') + shape(STONE, 'M-11 -44H11V-41H-11zM-11 -63H11V-60H-11z') + arch(0, -47, 6, 11) + shape(WHITE, 'M-6.500 -63V-74H6.500V-63z'.replaceAll('6.500', '6.5')) + arch(0, -64, 4, 7) + shape(CLAY, 'M-9 -73L0 -90L9 -73z')
    + `<path stroke="${INK}" stroke-width="1.8" d="M0 -89V-101M-4 -97H4"/>` + arch(0, 4, 9, 19) + `<circle cy="-26" r="3.6" fill="${INK}"/>`
    + bush(-37, 5, 8, TEAL) + bush(-26, 7, 6, DEEP) + bush(37, 5, 8, DEEP) + bush(26, 7, 6, TEAL)
})()
// Sheets, one over the other. Once the street is built, walking only slides them, which any phone can do smoothly.
const sheet = (inner, id = '') => `<svg class="capa"${id}>${inner}</svg>`
svg.innerHTML = sheet(piece(0)) + sheet(`${piece(1)}<g id="iglesia">${pale(MONSERRATE, .45)}</g><g id="fondo-ciudad">${SKYLINE.map((b) => `<g class="edificio">${pale(b.art(), .6)}</g>`).join('')}</g>`) + sheet(`${piece(2)}<rect id="avenida" fill="#6d665c"/>`)
  + `<div class="capa viva" id="banderas" aria-hidden="true"></div>` + sheet(shops.map((q) => `<g class="tienda">${pale(SHOPS[q.key](), FADED)}</g>`).join('')) + `<div class="capa viva" id="avenida-viva" aria-hidden="true"></div>` + sheet(`<defs><clipPath id="corte"><rect id="corte-r"/></clipPath><pattern id="adoquin" width="68" height="34" patternUnits="userSpaceOnUse"><path fill="#fff" fill-opacity=".09" d="M4 3h26v12H4zM38 3h26v12H38zM-13 20h26v12h-26zM21 20h26v12H21zM55 20h26v12H55z"/></pattern></defs>
  <g id="mundo">${LANDMARKS.map((l) => `<g class="hito papel">${l.art()}</g>`).join('')}<g id="luz"><path fill="none" stroke="${INK}" stroke-width="1.1" opacity=".4"/>${PYLONS.map(() => `<g class="torre-luz">${pylon()}</g>`).join('')}<g class="zapatos">${SNEAKERS()}</g></g>${TREES.map((t) => `<g class="arbol">${t.k === 'palm' ? palm() : guayacan()}</g>`).join('')}</g>
  <g id="paredes">${[3, 4, 5, 6].map(piece).join('')}</g>
  <g id="retrato" clip-path="url(#corte)"><image href="ciudad/portrait.webp"/></g>
  <g id="casas">${all.map((h) => { const inner = `<g class="fachada">${h.art()}</g>`; return `<g class="casa" data-key="${h.key}">${h.href ? `<a href="${h.href}" aria-label="${h.name}">${inner}</a>` : inner}</g>` }).join('')}</g>
  ${piece(9)}<g id="anden"><rect fill="${STONE}"/><rect fill="url(#adoquin)"/></g>${piece(8)}<g id="silla">${BENCH()}</g>${piece(7)}
  <g id="cuerda"><path fill="none" stroke="${INK}" stroke-width="2.5"/>${['ciudad/photo-1.jpg', 'ciudad/photo-2.jpg'].map((f) => `<g class="foto papel"><rect x="-31" width="62" height="70" fill="#fff"/><image href="${f}" x="-26" y="5" width="52" height="50" preserveAspectRatio="xMidYMid slice"/><rect x="-3" y="-7" width="6" height="14" fill="${RED}"/></g>`).join('')}</g>
  <g id="postes">${signs}</g>`) + `<div class="capa" id="asoma" aria-hidden="true"></div>`
const sheets = [...svg.children].map((el, i) => [el, [0, .03, .06][i] ?? 1]) // how fast each one passes by
const polys = PIECES.map((_, i) => svg.querySelector(`[data-piece="${i}"]`))
polys[PIECES.findIndex((q) => q.to === 'sun')].classList.add('sol')
const casas = [...svg.querySelectorAll('.casa')], arboles = [...svg.querySelectorAll('.arbol')], postes = [...svg.querySelectorAll('.poste')], hitos = [...svg.querySelectorAll('.hito')], fotos = [...svg.querySelectorAll('.foto')], tiendas = [...svg.querySelectorAll('.tienda')], edificios = [...svg.querySelectorAll('.edificio')]

/* ---------- layout ---------- */
let W, H, w, s, ground, streetW, pan, morph, u, ox, oy, plan = {}, from = [], to = [], face
const hill = (x0, x1, base, tops) => { // smooth ridge through a few tops
  const pts = []
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, k = t * (tops.length - 1), a = Math.min(tops.length - 2, Math.floor(k)), f = (1 - Math.cos((k - a) * Math.PI)) / 2
    pts.push([x0 + (x1 - x0) * t, tops[a] + (tops[a + 1] - tops[a]) * f])
  }
  return [...pts, [x1, base], [x0, base]]
}
function measure() {
  settled = false
  shutAll()
  W = innerWidth; H = $('#medida').clientHeight // the height with the browser's bars in view, so nothing jumps when they hide
  const wide = W > 820, key = wide ? 'wide' : 'tall', [nw, nh, head] = STAGE[key]
  const intro = H - $('#intro').offsetTop + (wide ? Math.min(84, H * .085) : Math.min(56, H * .06))
  // The name fills the space between the menu and the introduction.
  u = Math.min((W - (wide ? 100 : 36)) / nw, (H - 74 - intro) / (nh + head))
  ox = (W - nw * u) / 2; oy = 74 + head * u + Math.max(0, H - 74 - intro - (nh + head) * u) / 2
  // The street: the first group and the start of the second are in view when it arrives. On a low screen, the lamps stay under the title.
  w = Math.max(150, Math.min(W / (wide ? 6.7 : 2.15), H * (wide ? .36 : .27), 270, wide ? (H - 310) * .56 : W)); s = w / 340
  ground = H - (wide ? 74 : 70)
  let x = w * EDGE
  G.forEach((g, i) => {
    if (i) x += w * GAPS[i - 1].w
    g.x0 = x
    for (const h of g.houses) h.x = g.x0 + h.at * w
    g.x1 = x = g.houses.at(-1).x + w
  })
  // Room to walk a little past the last house, so the menu can tell the last two groups apart.
  const [l, c] = G.slice(-2).map((g) => (g.x0 + g.x1) / 2)
  streetW = Math.max(x + w * EDGE, (l + c) / 2 + W / 2 + w * .3)
  pan = Math.max(0, streetW - W); morph = H * 1.05
  $('#viaje').style.height = `${H + morph + H * .08 + pan * PACE + H * .3}px`
  for (const [el] of sheets) for (const [k, v] of Object.entries({ viewBox: `0 0 ${W} ${H}`, width: W, height: H })) el.setAttribute(k, v)

  const px = ([x, y, pw, ph]) => [ox + x * u, oy + y * u, pw * u, ph * u]
  const local = (key, pts) => { const h = all.find((q) => q.key === key); return pts.map(([x, y]) => [h.x + x * s, ground + (y - 600) * s]) }
  const title = $('#llegada')
  const under = title.offsetTop + title.offsetHeight
  // Signs hang above the highest roof.
  plan.tall = 606 * s + 56; plan.lamp = wide ? .95 : .8; plan.sign = wide ? .68 : .6
  const r = Math.min(W, H) * .062
  const peak = ground - 600 * s
  plan.bench = G[0].x1 + w * 1.98
  const targets = {
    sun: arc(W * (wide ? .86 : .5), Math.max(wide ? 110 + r : under + 8 + r, peak * (wide ? .42 : .62)), r, r, 0, 350),
    farHill: hill(-30, W + 40 + pan * .03, ground, [.02, .1, -.02, .17, .06, .2, .08].map((k) => peak + H * (.1 - k * (wide ? 1.05 : .6)))),
    nearHill: hill(-30, W + 40 + pan * .06, ground, [.0, .08, .02, .1, .03, .09].map((k) => peak + H * (.17 - k))),
    ventanilla: local('ventanilla', BODY.ventanilla), aquanova: local('aquanova', BODY.aquanova), posya: local('posya', BODY.posya), taller: local('taller', BODY.taller),
    post: box(G[1].x0 - POST * w - 4, ground - plan.tall, 8, plan.tall),
    bench: box(plan.bench + BACK[0] * s, ground + BACK[1] * s, BACK[2] * s, BACK[3] * s),
    road: box(-30, ground, W * 1.4, H - ground + 160),
  }
  PIECES.forEach((p, i) => { from[i] = resample(SHAPES[p.shape](px(p[key]))); to[i] = resample(targets[p.to]) })

  // Portrait: as wide as the arch, its bottom edge on the arch's.
  const [ax, ay, aw, ah] = px(PIECES[5][key]), fh = aw * 1.02 / 900 * 1180
  face = { x: ax - aw * .01, y: ay + ah - fh, w: aw * 1.02, h: fh }
  const img = svg.querySelector('#retrato image')
  for (const [k, v] of Object.entries({ x: face.x, y: face.y, width: face.w, height: face.h })) img.setAttribute(k, v)
  for (const [k, v] of Object.entries({ x: 0, y: 0, width: W, height: ay + ah })) svg.querySelector('#corte-r').setAttribute(k, v)

  const far = targets.farHill, top = far.slice(0, 41).reduce((a, b) => (b[1] < a[1] && b[0] < W * .85 && b[0] > W * .1 ? b : a), [0, H])
  plan.church = top
  postes.forEach((el) => {
    const text = el.querySelector('.calle').getComputedTextLength() * .84
    el.querySelector('.lamina').setAttribute('width', text + 74)
    el.querySelector('.filo').setAttribute('width', text + 66)
    el.querySelector('.flecha').setAttribute('transform', `translate(${text + 44} 30) rotate(45)`)
  })
  for (const el of svg.querySelectorAll('#anden rect')) for (const [k, v] of Object.entries({ x: -W * 2, y: ground, width: streetW + W * 4, height: H })) el.setAttribute(k, v)
  svg.querySelector('#anden rect').setAttribute('height', 13)
  const L = G[3], a = [L.x1 - 6 * s, ground - 420 * s], b = [G[4].x0 - POST * w, ground - 330 * s]
  // The photos of the wins hang between their house and the next lamp post.
  svg.querySelector('#cuerda > path').setAttribute('d', `M${a}Q${(a[0] + b[0]) / 2} ${Math.max(a[1], b[1]) + 34 * s} ${b}`)
  plan.fotos = [.45, .84].map((t) => [a[0] + (b[0] - a[0]) * t, (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * (Math.max(a[1], b[1]) + 34 * s) + t * t * b[1]])
  // On a low screen the towers would stand behind the title.
  svg.classList.toggle('bajo', ground - 890 * s < under)
  svg.classList.toggle('tapada', plan.church[1] - 46 < under && plan.church[0] - pan * .03 - 30 < title.offsetLeft + title.offsetWidth)
  // The tower stands above the roofs. Where it would reach the title, or the menu, it sinks behind the hill.
  const at = W * (wide ? .72 : .88), clear = at - pan * .03 - 215 * s > title.offsetLeft + title.offsetWidth
  plan.tower = [at, Math.max(0, (clear ? 66 : under + 14) - (ground - 920 * s))]
  for (const [k, v] of Object.entries({ x: -W * 2, y: ground - 34 * s, width: W * 6, height: 40 * s })) svg.querySelector('#avenida').setAttribute(k, v)
  // Every cable hangs a little between two posts. The sneakers hang over the first gap.
  const spots = PYLONS.map((f) => f()), sag = 46
  svg.querySelector('#luz > path').setAttribute('d', spots.slice(1).map((b, i) => WIRES.map(([dx, y]) => { const a = spots[i], top = ground - y * s; return `M${(a + dx * s).toFixed(1)} ${top.toFixed(1)}Q${((a + b) / 2 + dx * s).toFixed(1)} ${(top + sag * 2 * s).toFixed(1)} ${(b + dx * s).toFixed(1)} ${top.toFixed(1)}` }).join('')).join(''))
  svg.querySelectorAll('.torre-luz').forEach((el, i) => el.setAttribute('transform', `translate(${spots[i].toFixed(1)} ${ground}) scale(${s})`))
  const shoes = G[0].houses[1].x + w * 1.27, next = spots.findIndex((q) => q > shoes), t = (shoes - spots[next - 1]) / (spots[next] - spots[next - 1])
  svg.querySelector('.zapatos').setAttribute('transform', `translate(${(shoes + WIRES[0][0] * s).toFixed(1)} ${(ground - (WIRES[0][1] - sag * 4 * t * (1 - t)) * s).toFixed(1)}) scale(${s})`)
  // The rest of the city leaves room for the tower and for Monserrate.
  plan.city = SKYLINE.map((b) => {
    const x = b.near === undefined ? b.at * w : at + b.near * s, half = (b.w ?? 0) * s / 2
    if (b.near === 0) return x
    return b.near === undefined && Math.abs(x - at) < half + 200 * s || Math.abs(x - plan.church[0]) < half + 26 ? null : x
  })
  avenue()
  render()
  follow()
}

/* ---------- one frame, from how far the page has scrolled ---------- */
const clamp = (v) => Math.max(0, Math.min(1, v))
const strolled = () => clamp((scrollY - doorstep()) / (pan * PACE || 1)) * pan // how far along the street
const ease = (t) => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const pop = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2)
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const blend = (a, b, t) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t))})`
let settled = false, current
const LANDS = { ventanilla: .68, aquanova: .71, posya: .73, taller: .75 } // when the letter has become the wall, the house appears on it
function render() {
  const y = scrollY
  let p = clamp(y / morph)
  if (still.matches) p = p > .35 ? 1 : 0
  if (p === 1 && settled) { stroll(); return land() }
  if (settled && p < 1) shutAll() // no window stays behind when the street folds up
  settled = p === 1
  PIECES.forEach((q, i) => {
    const t = ease(clamp((p - .06 - q.at * .5) / .56)), a = from[i], b = to[i]
    // On the way, a piece tips over a little, as paper does.
    const swing = q.to === 'road' ? 0 : Math.sin(t * Math.PI) * (i % 2 ? .22 : -.22), c = Math.cos(swing), n = Math.sin(swing)
    let cx = 0, cy = 0
    const pts = a.map(([ax, ay], k) => { const v = [ax + (b[k][0] - ax) * t, ay + (b[k][1] - ay) * t]; cx += v[0]; cy += v[1]; return v })
    cx /= N; cy /= N
    const rough = 1 - t * .75
    polys[i].setAttribute('points', pts.map(([vx, vy], k) => { const dx = vx - cx, dy = vy - cy; return `${(cx + dx * c - dy * n + wobble[i][k][0] * rough * .5).toFixed(1)},${(cy + dx * n + dy * c + wobble[i][k][1] * rough * .5).toFixed(1)}` }).join(' '))
    polys[i].setAttribute('fill', q.end ? blend(q.color, q.end, clamp((t - .45) / .45)) : q.color)
  })
  // The portrait steps down behind the arch before the arch leaves.
  const bow = ease(clamp(p / .13))
  svg.querySelector('#retrato').firstElementChild.setAttribute('y', face.y + bow * face.h * 1.05)
  svg.querySelector('#retrato').style.display = bow === 1 ? 'none' : ''

  // While the street is being built, what stands further along can wait.
  const inReach = (x) => settled || x - w < W
  all.forEach((h, i) => {
    const el = casas[i], own = h.key in LANDS, t = own ? clamp((p - LANDS[h.key]) / .07) : clamp((p - .64 - (i % 4) * .025) / .15)
    el.style.visibility = t > 0 && inReach(h.x) ? 'visible' : 'hidden'
    el.style.opacity = own ? t : 1
    el.setAttribute('transform', `translate(${h.x.toFixed(1)} ${ground}) scale(${s} ${(own ? s : s * pop(t)).toFixed(4)}) translate(0 -600)`)
  })
  const rise = (k) => pop(clamp((p - .62 - k * .02) / .16))
  arboles.forEach((el, i) => {
    const x = TREES[i].x(), k = s * (TREES[i].k === 'palm' ? 1 : .95)
    el.style.display = inReach(x) ? '' : 'none'
    el.setAttribute('transform', `translate(${x.toFixed(1)} ${ground}) scale(${k} ${(k * rise(i % 5)).toFixed(4)})`)
  })
  tiendas.forEach((el, i) => {
    const x = shops[i].x()
    el.style.visibility = p > .64 && inReach(x) ? 'visible' : 'hidden'
    el.setAttribute('transform', `translate(${x.toFixed(1)} ${ground - 32 * s}) scale(${s} ${(s * rise(i + 2)).toFixed(4)}) translate(0 -600)`)
  })
  edificios.forEach((el, i) => {
    el.style.display = plan.city[i] === null ? 'none' : ''
    if (plan.city[i] !== null) el.setAttribute('transform', `translate(${plan.city[i].toFixed(1)} ${ground + (SKYLINE[i].near === undefined ? 0 : plan.tower[1])}) scale(${s} ${(s * rise(i % 5)).toFixed(4)})`)
  })
  hitos.forEach((el, i) => {
    const x = G[LANDMARKS[i].group].houses[LANDMARKS[i].house].x + w * .5
    el.style.display = inReach(x) ? '' : 'none'
    el.setAttribute('transform', `translate(${x.toFixed(1)} ${ground}) scale(${s} ${(s * rise(i + 1)).toFixed(4)})`)
  })
  const late = clamp((p - .76) / .1)
  svg.querySelector('#iglesia').setAttribute('transform', `translate(${plan.church[0].toFixed(1)} ${plan.church[1] + 2 - (1 - pop(late)) * -60}) scale(${W > 820 ? .42 : .34})`)
  svg.querySelector('#iglesia').style.opacity = late > 0 ? 1 : 0
  svg.querySelector('#silla').setAttribute('transform', `translate(${plan.bench.toFixed(1)} ${ground}) scale(${s})`)
  svg.querySelector('#silla').style.opacity = late
  svg.querySelector('#cuerda').style.opacity = svg.querySelector('#avenida').style.opacity = svg.querySelector('#luz').style.opacity = late
  for (const el of [live, flags]) { el.style.opacity = late; el.style.display = late > 0 ? '' : 'none' }
  fotos.forEach((el, i) => el.setAttribute('transform', `translate(${plan.fotos[i]}) rotate(${i ? 4 : -5}) scale(${s * 1.7})`))
  svg.querySelector('#anden').style.opacity = late
  svg.querySelector('#adoquin').setAttribute('patternTransform', `translate(0 ${ground + 18})`)
  postes.forEach((el, i) => {
    const x = G[i].x0 - POST * w, open = pop(clamp((p - .74 - i * .01) / .12)), up = plan.tall * rise(i)
    const pole = el.querySelector('.palo'), top = ground - plan.tall
    if (pole) for (const [k, v] of Object.entries({ x: x - 4, y: ground - up, width: 8, height: Math.max(0, up) })) pole.setAttribute(k, v)
    el.querySelector('.farol').setAttribute('transform', `translate(${x.toFixed(1)} ${top.toFixed(1)}) scale(${(plan.lamp * open).toFixed(3)})`)
    el.querySelector('.senal').setAttribute('transform', `translate(${(x + 2).toFixed(1)} ${(top + 9).toFixed(1)}) scale(${(plan.sign * open).toFixed(3)} ${plan.sign})`)
    el.querySelector('.senal').style.visibility = open > 0 ? 'visible' : 'hidden'
  })
  $('#intro').style.opacity = 1 - clamp((p - .02) / .1)
  $('#intro').style.visibility = p > .13 ? 'hidden' : 'visible'
  $('#llegada').style.opacity = clamp((p - .9) / .08)
  welcome(p)

  carryOn()
  stroll()
  land()
}
// Big paper letters say welcome while the name turns into the street behind them: they jump in one by one, stay, and fly off.
// On the way back to the name they keep quiet.
const sign = $('#bienvenida')
sign.innerHTML = `<span class="sr"><span></span> Bogotá</span><span class="saludo" aria-hidden="true"></span><span class="letras" aria-hidden="true">${[...'BOGOTÁ'].map((c) => `<b data-c="${c}">${c}</b>`).join('')}</span>`
const flakes = [sign.querySelector('.saludo'), ...sign.querySelectorAll('b')]
function welcome(p) {
  sign.style.visibility = p > .2 && p < .93 ? 'visible' : 'hidden'
  if (p <= .2 || p >= .93) { sign.style.opacity = p >= .93 ? 0 : 1; return }
  sign.style.opacity = (riding || heading) < 0 ? 0 : 1
  flakes.forEach((el, i) => {
    const come = pop(clamp((p - .21 - i * .018) / .12)), go = clamp((p - .78 - i * .008) / .09) ** 2, tilt = i ? [-4, 3, -2, 4, -3, 3][i - 1] : -2
    el.style.transform = `translateY(${((1 - come) * H * .3 - go * H * 1.05).toFixed(1)}px) rotate(${(tilt + (1 - come) * 25 - go * tilt * 5).toFixed(2)}deg) scale(${Math.max(0, come).toFixed(3)})`
  })
}
function land() {
  if (!aim || !settled) return
  const a = aim.querySelector('a')
  aim = null
  a.focus({ preventScroll: true, focusVisible: true })
}
// Along the street, only the sheets move.
function stroll() {
  const walk = strolled()
  svg.classList.toggle('anda', settled && close === null)
  for (const [el, pace] of sheets) el.style.transform = walk * pace ? `translate(${(-walk * pace).toFixed(2)}px, 0)` : ''
  // Which group is in the middle of the screen?
  const far = (g) => Math.abs((g.x0 + g.x1) / 2 - walk - W / 2), here = close !== null ? group.id : settled ? G.reduce((best, g) => (far(g) < far(best) ? g : best)).id : null
  if (here === current) return
  current = here
  if (here) [...$('#llegada').children].forEach((el, i) => el.classList.toggle('aqui', G[i].id === here))
  for (const a of $('#menu').children) a.dataset.id === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
}

/* ---------- what moves behind the houses: the red buses on the avenue, and the flags ---------- */
const live = svg.querySelector('#avenida-viva'), flags = svg.querySelector('#banderas')
const FLAGS = [{ x: () => G[0].x1 + w * 1.22, top: 740 }, { x: () => G[3].houses[1].x + w * .78, top: 690 }] // over the corner shop, and over the wins
const picture = (cls, { w: a, h: b }, art, x, top) => `<svg class="${cls}" viewBox="0 0 ${a} ${b}" width="${a * s}" height="${b * s}" style="left:${x}px;top:${top}px">${art}</svg>`
let laidOut = ''
function avenue() {
  const size = [W, H, streetW].join()
  if (size === laidOut) return // another language changes nothing here, so the buses go on
  laidOut = size
  // One bus goes by every so often, wherever you stand: they all move one distance on, and start again unnoticed.
  const apart = Math.max(W * 1.7, BUS.w * s + W * .9), n = still.matches ? 1 : Math.ceil((streetW + W) / apart) + 1
  live.innerHTML = Array.from({ length: n }, (_, i) => picture('bus', BUS, BUS.art(), still.matches ? G[1].x1 - BUS.w * s * .1 : (i - 1) * apart - W / 2, ground - (BUS.h + 8) * s)).join('')
  flags.innerHTML = FLAGS.map((f) => picture('bandera', FLAG, FLAG.art(still.matches), f.x(), ground - f.top * s)).join('')
  if (!still.matches) for (const el of live.querySelectorAll('.bus')) el.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${apart}px)` }], { duration: apart / (W > 820 ? 170 : 110) * 1000, iterations: Infinity })
}

/* ---------- windows that open a little, to say that you can come in ---------- */
// A copy of the window lies on the drawing for a moment, so only that small piece moves.
const asoma = svg.querySelector('#asoma')
const slot = (h) => (h.shut ? [100, 140, 318] : [35, 270, 210]) // left, width and height of a window, or of the door
function peek(g, i) {
  const h = g.visits[i], [x, a, b] = slot(h), win = document.createElement('div')
  win.className = `window${h.shut ? ' puerta' : ''}`
  win.dataset.i = `asoma-${h.scene}`
  win.style.cssText = `left:${g.houses[i].x + x * s}px;top:${ground + (h.y - 600) * s}px;width:${a * s}px;height:${b * s}px;--bars:${h.bars};--glass:${h.glass}`
  win.innerHTML = `<img class="scene" src="${h.shut ? 'ciudad/portrait.webp' : h.picture ?? `ciudad/${h.scene}.svg`}" alt=""><span class="leaf l"></span><span class="leaf r"></span>`
  shut(win, h)
  asoma.append(win)
  win.querySelector('img').decode().catch(() => {}).then(() => requestAnimationFrame(() => win.classList.add('asomada')))
  return () => { win.classList.remove('asomada'); setTimeout(() => win.remove(), still.matches ? 0 : 520) }
}
let turn = 0, hovered = null, leave = null
const shutAll = () => { clearTimeout(turn); hovered = leave = null; svg.querySelector('#asoma').replaceChildren() }
// Once you stand still in a street, its windows open one after the other, twice. Then the street is quiet again.
function invite(k = 0, wait = 700) {
  clearTimeout(turn)
  if (still.matches || !settled || close !== null) return
  turn = setTimeout(() => {
    const g = G.find((q) => q.id === current), walk = strolled()
    if (!g || close !== null || $('#cuarto').open || document.hidden) return
    const seen = g.visits.map((_, i) => i).filter((i) => { const [x, a] = slot(g.visits[i]), left = g.houses[i].x - walk + x * s; return left > 0 && left + a * s < W })
    if (k >= seen.length * 2) return
    if (hovered === null) setTimeout(peek(g, seen[k % seen.length]), 1150)
    invite(k + 1, 1900)
  }, wait)
}
// A mouse over a house opens its window too.
svg.addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse' || !settled || close !== null) return
  const key = e.target.closest('.casa')?.dataset.key ?? null
  if (key === hovered) return
  leave?.()
  leave = null; hovered = key
  const g = G.find((q) => q.visits.some((h) => h.scene === key))
  if (g) { asoma.replaceChildren(); leave = peek(g, g.visits.findIndex((h) => h.scene === key)) }
})
svg.addEventListener('pointerleave', () => { leave?.(); leave = hovered = null })

/* ---------- menu, houses that open below, keyboard ---------- */
// The title says which street this is. All five lie in one place, so the drawing always leaves room for the longest.
$('#llegada').innerHTML = G.map((g, i) => `<div${i ? '' : ' class="aqui"'}><p class="titulo"></p><p></p></div>`).join('')
$('#menu').innerHTML = G.map((g) => `<a href="#${g.id}" data-id="${g.id}"></a>`).join('')
const go = (top) => scrollTo({ top, behavior: still.matches ? 'auto' : 'smooth' })
const seat = (x) => doorstep() + Math.max(0, Math.min(pan, x - W / 2)) * PACE
$('#menu').addEventListener('click', (e) => {
  const g = G.find((q) => q.id === e.target.dataset.id)
  if (!g) return
  e.preventDefault()
  walkTo(g, e.detail === 0)
})
/* Between the name and the street nobody has to scroll by hand: one nudge plays the whole change, down or back up. */
let riding = 0, rideFrame = 0, rested = 0, touching = null, lastY = 0, heading = 1
const doorstep = () => morph + H * .08 // where the street begins
const glide = (t) => { const r = .16, v = 1 / (1 - r); return t < r ? v * t * t / 2 / r : t > 1 - r ? 1 - v * (1 - t) ** 2 / 2 / r : v * (t - r / 2) } // an even pace, with a soft start and end
function ride(way) {
  if (riding === way) return
  cancelAnimationFrame(rideFrame)
  riding = way
  const y0 = scrollY, y1 = way > 0 ? doorstep() : 0, long = Math.max(500, (way > 0 ? 5200 : 2400) * Math.abs(y1 - y0) / doorstep())
  let t0
  rideFrame = requestAnimationFrame(function step(now) {
    t0 ??= now
    const t = clamp((now - t0) / long)
    scrollTo({ top: y0 + (y1 - y0) * glide(t), behavior: 'instant' })
    if (t < 1) rideFrame = requestAnimationFrame(step)
    else { riding = 0; rested = performance.now() }
  })
}
const getOff = () => { cancelAnimationFrame(rideFrame); riding = 0 }
// Which ride does this nudge ask for? None in the street itself, inside a house, or for whoever prefers less motion.
const rideFor = (way) => {
  if (still.matches || close !== null || document.querySelector('dialog[open]')) return 0
  return way > 0 ? (scrollY < doorstep() - 2 ? 1 : 0) : scrollY > 0 && scrollY <= doorstep() + 2 ? -1 : 0
}
let wheeled = 0
addEventListener('wheel', (e) => {
  if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
  const way = Math.sign(e.deltaY), now = performance.now(), trailing = now - wheeled < 120 && now - rested < 700 // a trackpad keeps rolling for a while
  wheeled = now
  if (way < 0 && !riding && !still.matches && close === null && scrollY > doorstep() + 2 && scrollY + e.deltaY < doorstep()) { // walking back stops at the first house
    e.preventDefault()
    rested = now
    return scrollTo({ top: doorstep(), behavior: 'smooth' })
  }
  const next = rideFor(way)
  if (riding || next || trailing) e.preventDefault()
  if (next && !trailing) ride(next)
}, { passive: false })
const drag = (e) => {
  if (!touching || e.touches.length > 1) return
  const dx = e.touches[0].clientX - touching[0], dy = e.touches[0].clientY - touching[1]
  if (!riding && Math.abs(dx) > Math.abs(dy)) return
  const next = rideFor(dy < 0 ? 1 : -1)
  if ((riding || next) && e.cancelable) e.preventDefault()
  if (next && Math.abs(dy) > 6 && e.cancelable) ride(next)
}
addEventListener('touchstart', (e) => { touching = e.target.closest?.('#menu') ? null : [e.touches[0].clientX, e.touches[0].clientY] }, { passive: true })
for (const type of ['touchend', 'touchcancel']) addEventListener(type, (e) => { if (!e.touches.length) { touching = null; settle() } }, { passive: true })
addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('select, input, textarea') || e.key === ' ' && e.target.closest?.('a, button')) return
  const way = { ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[e.key], next = way && rideFor(way)
  if (next || way && riding) e.preventDefault()
  if (next) ride(next)
})
// Whoever ends up halfway by other means, such as a swipe that runs out or the scroll bar, is taken the rest of the way.
let settling = 0
function settle() {
  clearTimeout(settling)
  settling = setTimeout(() => { if (!riding && !touching && scrollY > 2 && rideFor(1)) ride(heading > 0 || scrollY > doorstep() * .75 ? 1 : -1) }, 160)
}
// Fingers are only watched up to the doorstep, so the street itself scrolls as smoothly as any page.
let watched = false
function watch() {
  if (scrollY !== lastY) heading = scrollY > lastY ? 1 : -1
  lastY = scrollY
  const here = scrollY <= doorstep() + 2
  if (here !== watched) { watched = here; here ? addEventListener('touchmove', drag, { passive: false }) : removeEventListener('touchmove', drag) }
  if (here && !riding) settle()
}
addEventListener('scroll', watch, { passive: true })
$('.bajar').addEventListener('click', (e) => (still.matches || e.detail === 0 ? walkTo(G[0], e.detail === 0, 0) : ride(1)))
$('.logo').addEventListener('click', (e) => { e.preventDefault(); getOff(); stepBack(true); go(0) })
// With a keyboard, walking to a street also moves the focus to its first house, as soon as the houses stand.
let aim = null
const start = (g) => (W > 820 ? (g.x0 + g.x1) / 2 : Math.min((g.x0 + g.x1) / 2, g.x0 + w * .62)) // a phone shows the green sign and the first house
function walkTo(g, keyboard, x = start(g)) {
  getOff()
  stepBack(true)
  aim = keyboard ? casas[all.indexOf(g.houses[0])] : null
  go(seat(x))
  render()
}
svg.addEventListener('focusin', (e) => { // the street follows the focus
  if (!e.target.matches(':focus-visible') || close !== null) return
  const { left, right } = e.target.getBoundingClientRect()
  if (left < 0 || right > W) go(seat(all[casas.indexOf(e.target.closest('.casa'))].x + w / 2))
})
const street = $('#street'), backdrop = $('.fondo')
let windows = [], group = G[0]
function settleIn(g) { // the houses of this group, now with windows that open
  group = g
  street.replaceChildren(backdrop)
  street.insertAdjacentHTML('beforeend', g.visits.map(houseHTML).join(''))
  windows = [...street.querySelectorAll('.window')]
  windows.forEach((win, i) => { if (i) win.parentElement.style.marginLeft = `calc(var(--hw) * ${g.next[i - 1]})` })
  windows.forEach((win, i) => shut(win, g.visits[i]))
  $('#cerca').setAttribute('aria-label', TEXTS[document.documentElement.lang].groups[G.indexOf(g)])
}
/* ---------- the camera: it comes closer to the houses of a street ---------- */
const near = $('#cerca')
let close = null, moving = []
// Where everything stands once the camera is close: k times bigger, moved by (dx, dy).
function shot() {
  const wide = W > 820, n = group.visits.length, span = group.houses[n - 1].at + 1, soil = wide ? 54 : 48
  const top = wide ? 128 : 192
  const k = Math.min((wide ? W * .92 / span : W * .78) / w, (H - soil - top) / (group.id === 'experiencia' ? 730 * s : plan.tall)), hw = w * k
  const pad = wide ? (W - hw * span) / 2 + (n > 3 ? 0 : hw * .06) : (W - hw) / 2
  near.style.setProperty('--hw', `${hw}px`); near.style.setProperty('--pad', `${pad}px`); near.style.setProperty('--suelo', `${soil + near.clientHeight - H}px`)
  backdrop.style.width = `${Math.ceil(pad * 2 + hw * span)}px`
  const y = H - soil - k * ground
  // Monserrate and the tallest buildings step aside when they would reach the hint.
  svg.classList.toggle('sin-iglesia', y + k * (plan.church[1] - 46) < (wide ? 104 : 186))
  edificios.forEach((el, i) => el.classList.toggle('alto', y + k * (ground - SKYLINE[i].h * s + (SKYLINE[i].near === undefined ? 0 : plan.tower[1])) < (wide ? 124 : 190)))
  return { k, x: pad - street.scrollLeft - k * (group.x0 - strolled()), y }
}
const frame = ({ k, x, y }) => `translate(${x}px, ${y}px) scale(${k})`
// Up close, the drawing lies on the same strip as the houses, so a swipe moves both as one.
function join() {
  const c = shot()
  backdrop.append(svg)
  svg.style.transform = frame({ ...c, x: c.x + street.scrollLeft })
}
const part = () => { $('#escena').prepend(svg); svg.style.transform = '' }
const follow = () => { if (svg.parentElement === backdrop) join() }
// The mountains and the road end just outside the screen. Up close, these carry them on, on both sides.
const sides = ['farHill', 'nearHill', 'road'].map((to) => {
  const i = PIECES.findIndex((q) => q.to === to), el = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  el.setAttribute('fill', PIECES[i].end || PIECES[i].color)
  polys[i].after(el)
  return [i, el]
})
function carryOn() {
  for (const [i, el] of sides) {
    if (!settled) { el.setAttribute('d', ''); continue }
    if (PIECES[i].to === 'road') { el.setAttribute('d', `M${-W * 2} ${ground + 5}H${streetW + W * 2}V${H * 2}H${-W * 2}Z`); continue }
    const pts = to[i], x0 = Math.min(...pts.map((q) => q[0])), x1 = Math.max(...pts.map((q) => q[0]))
    const edge = (x) => Math.min(...pts.filter((q) => Math.abs(q[0] - x) < 1).map((q) => q[1]))
    const side = (x, d) => { const y = edge(x), h = H * .07; return `M${x - d * 14} ${ground + 6}V${y}H${x}C${x + d * W * .3} ${y} ${x + d * W * .3} ${y + h} ${x + d * W * .6} ${y + h}S${x + d * W} ${y} ${x + d * W * 2} ${y}V${ground + 6}Z` }
    el.setAttribute('d', side(x0, -1) + side(x1, 1) + `M${W / 2} ${ground + 6}v-16H${x0}v16ZM${W / 2} ${ground + 6}v-16H${x1}v16Z`)
  }
}
// The drawing and the houses on top of it share the same movement, so they look like one picture.
async function zoom(back) {
  if (still.matches) return
  const c = shot(), how = { duration: back ? 560 : 640, easing: 'cubic-bezier(.5, 0, .2, 1)', fill: 'both', direction: back ? 'reverse' : 'normal' }
  moving = [
    svg.animate([{ transform: 'translate(0px, 0px) scale(1)' }, { transform: frame(c) }], how),
    street.animate([{ transform: `translate(${-c.x / c.k}px, ${-c.y / c.k}px) scale(${1 / c.k})` }, { transform: 'translate(0px, 0px) scale(1)' }], how),
  ]
  await Promise.all(moving.map((m) => m.finished)).catch(() => {})
}
const rest = () => { for (const m of moving) m.cancel(); moving = [] }
const center = (i) => { const h = windows[i].parentElement; street.scrollLeft = h.offsetLeft + h.offsetWidth / 2 - W / 2 }
const visitHouse = (i) => { close = i; return enter(group.visits, i, () => windows[close].getBoundingClientRect()) }
// On a phone the street is already close, so a tap goes in from there and closing comes back to it.
let direct = false
const drawn = (i) => casas[all.indexOf(group.houses[i])]
const opening = (i) => () => { // where the window, or the door, of a drawn house is on the screen
  const h = group.visits[i], [x, w, tall] = h.shut ? [100, 140, 318] : [35, 270, 210]
  return new DOMRect(group.houses[i].x - strolled() + x * s, ground + (h.y - 600) * s, w * s, tall * s)
}
// One click: the camera walks up to the house and goes straight in.
async function approach(g, i) {
  if (close !== null) return
  shutAll()
  direct = W <= 820
  if (direct) { group = g; drawn(i).querySelector('a').focus({ preventScroll: true }); return enter(g.visits, i, opening(i)) }
  settleIn(g)
  close = i
  opened(stepBack)
  near.hidden = false
  shot()
  center(i)
  document.documentElement.classList.add('cerca')
  svg.inert = true
  await zoom(false)
  if (close === null) return
  stroll()
  join()
  rest()
  windows[i].focus({ preventScroll: true })
  await visitHouse(i)
  if (close !== null && windows.length > 1) near.classList.add('lista')
}
async function stepBack(at_once) {
  if (close === null) return
  closed(stepBack)
  const i = close
  near.classList.remove('lista')
  rest()
  part()
  if (!at_once) await zoom(true)
  close = null
  stroll()
  rest()
  near.hidden = true
  svg.inert = false
  document.documentElement.classList.remove('cerca')
  drawn(i).querySelector('a').focus({ preventScroll: true })
}
near.addEventListener('click', (e) => {
  if (!near.classList.contains('lista')) return
  const house = e.target.closest('.house')
  if (!house) return stepBack()
  visitHouse(windows.indexOf(house.querySelector('.window')))
})
// Scrolling on up or down goes back to the street, so nobody gets stuck here.
near.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > 30 && Math.abs(e.deltaY) > Math.abs(e.deltaX) && near.classList.contains('lista')) stepBack() }, { passive: true })
addEventListener('keydown', (e) => { if (e.key === 'Escape' && near.classList.contains('lista') && !$('#cuarto').open) stepBack() })
setUpRoom((i) => {
  if (direct) { // the street walks along with you
    const h = group.houses[i]
    scrollTo({ top: seat(h.x + w / 2), behavior: 'instant' })
    render()
    return opening(i)
  }
  close = i; center(i); return () => windows[i].getBoundingClientRect() }, (i) => {
  if (direct) drawn(i).querySelector('a').focus({ preventScroll: true })
  else if (windows.length === 1) return stepBack() // a house alone: straight back to the street
}, async (key) => { // from one house to another, along the street
  const g = G.find((q) => q.visits?.some((h) => h.scene === key)), i = g.visits.findIndex((h) => h.scene === key)
  await stepBack()
  go(seat(W > 820 ? (g.x0 + g.x1) / 2 : g.houses[i].x + w / 2))
  await new Promise((done) => setTimeout(done, still.matches ? 150 : 1100))
  approach(g, i)
})

svg.addEventListener('click', (e) => {
  const a = e.target.closest('a')
  if (!a) return
  e.preventDefault()
  if (a.dataset.lang) return speak(a.dataset.lang)
  const key = a.closest('.casa').dataset.key, g = G.find((q) => q.houses.some((h) => h.key === key))
  approach(g, g.houses.findIndex((h) => h.key === key))
})

/* ---------- languages ---------- */
function speak(lang) {
  const t = TEXTS[lang]
  document.documentElement.lang = lang
  for (const el of document.querySelectorAll('[data-text]')) el.innerHTML = t[el.dataset.text] // our own words, some of them in bold
  for (const el of [sign.querySelector('.sr span'), flakes[0]]) el.textContent = t.welcome
  G.forEach((g, i) => {
    $('#menu').children[i].textContent = t.groups[i]
    const [name, line] = $('#llegada').children[i].children
    name.textContent = t.groups[i]
    line.textContent = t.signs[i]
    postes[i].querySelector('.calle').textContent = t.groups[i].toLocaleUpperCase(lang)
  })
  svg.querySelectorAll('.cambia tspan').forEach((el, i) => { el.textContent = t.sign[i] })
  try { localStorage.setItem('idioma', lang) } catch { /* no storage here: it lasts until the page closes */ }
  for (const [h, i] of [[WORK, 1], [CONTACT, 4]]) {
    h.name = t.groups[i]
    h.label = h.name.toLocaleUpperCase(lang)
    svg.querySelector(`[data-key=${h.scene}] .nombre`).innerHTML = nameplate(h)
    svg.querySelector(`[data-key=${h.scene}] a`).setAttribute('aria-label', h.name)
  }
  $('#cerca').setAttribute('aria-label', t.groups[G.indexOf(group)])
  $('#menu').setAttribute('aria-label', t.menu)
  $('#idioma').setAttribute('aria-label', t.choose)
  $('#idioma').value = lang
  svg.setAttribute('aria-label', t.drawing)
  measure()
  // Some letters live in a second font file, so measure again once it is here.
  document.fonts.load('700 36px Overpass', t.groups.join('').toLocaleUpperCase(lang)).then(measure)
}
$('#idioma').innerHTML = Object.entries(TEXTS).map(([k, t]) => `<option value="${k}" lang="${k}">${t.lang}</option>`).join('')
$('#idioma').addEventListener('change', (e) => speak(e.target.value))

let queued = false
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; render(); invite() }) } }, { passive: true })
addEventListener('resize', () => { if (innerWidth !== W || $('#medida').clientHeight !== H) measure() }) // a phone's bars come and go: nothing to do then
Promise.all(['700 19px Rethink', '700 36px Overpass'].map((f) => document.fonts.load(f))).then(measure)
let saved
try { saved = localStorage.getItem('idioma') } catch { /* as above */ }
speak(TEXTS[saved] ? saved : 'en')
watch()

/* ---------- the entrance: ten pieces of paper fall and spell the name, and Farid looks out of the A ---------- */
if (!still.matches && scrollY < 10) {
  const face = new Image(), falls = []
  face.src = 'ciudad/portrait.webp'
  const play = (el, frames, delay, duration, easing) => { const a = el.animate(frames, { delay, duration, easing, fill: 'backwards' }); falls.push(a); return a }
  const order = PIECES.map((q, i) => [q[W > 820 ? 'wide' : 'tall'], i]).sort(([a], [b]) => (W > 820 ? a[0] - b[0] : a[1] - a[0] * .02 - b[1] + b[0] * .02)) // from left to right
  order.forEach(([, i], k) => {
    const turn = (k % 2 ? 1 : -1) * (14 + k * 5 % 17)
    play(polys[i], [{ transform: `translateY(${-H * 1.05}px) rotate(${turn}deg)` }, { transform: `translateY(${H * .012}px) rotate(${turn * -.08}deg)`, offset: .78 }, { transform: 'none' }], k * 75, 620, 'cubic-bezier(.3, .1, .3, 1)')
  })
  const person = svg.querySelector('#retrato image')
  const rises = play(person, [{ transform: `translateY(${H * .7}px)` }, { transform: 'none' }], 900, 650, 'cubic-bezier(.2, .9, .3, 1.08)')
  // On a slow connection, the portrait waits below until all of it is here.
  rises.pause()
  face.decode().catch(() => {}).then(() => { if (rises.playState === 'paused') { rises.currentTime = Math.min(900, performance.now() - began); rises.play() } })
  const began = performance.now()
  play($('#intro'), [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], 500, 500, 'ease-out')
  addEventListener('scroll', () => falls.forEach((a) => a.finish()), { once: true, passive: true })
}
