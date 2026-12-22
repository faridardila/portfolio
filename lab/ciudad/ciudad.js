// Ten paper pieces spell FARID. Scrolling turns them into a street in Bogotá, then walks along it.
import { DESIGNS, path } from '../rejas/bars.js'
import { HOUSES, fern, followSun, hang, houseHTML, poly, rect, rnd, surround, tiles, toggle } from '../rejas/houses.js'
const $ = (s) => document.querySelector(s)
const still = matchMedia('(prefers-reduced-motion: reduce)')
const INK = '#141414', RED = '#c52929', DARKRED = '#8f1a1f', TEAL = '#3aa89c', DEEP = '#17564f', WHITE = '#fbfaf6', YELLOW = '#ffd84d', GREY = '#d9d5ca', ROSE = '#eeb0a6', BRICK = '#a8482a', MIST = '#7cc4a4'

/* ---------- façades, drawn in a 340 x 600 box that stands on its bottom edge ---------- */
const bars = (design, version, color, glass, x, y, w = 270, h = 210) => `<g transform="translate(${x} ${y}) scale(${w / 270} ${h / 210})"><path fill="${glass}" d="M0 0h270v210H0z"/><g fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round"><path d="M0 0h270v210H0zM135 0v210"/>${DESIGNS[design](rnd, version).map((p) => `<path d="${path(p)}"${p.piece === 'spear' ? ` fill="${color}"` : p.piece === 'collar' ? ' stroke-width="9"' : p.piece === 'twist' ? ' stroke-width="2.6"' : ''}/>`).join('')}</g></g>`
const project = (h, version = 0) => h.art() + bars(h.design, version, h.bars, h.glass, 35, h.y)
const greeting = (x, y, t, color, bg) => rect(WHITE, x - 7, y - 7, 98, 114) + rect(bg, x, y, 84, 100) + `<text x="${x + 42}" y="${y + 72}" text-anchor="middle" font-family="Rethink" font-weight="800" font-size="62" fill="${color}">${t}</text>`
const plaque = (y, w, t) => rect(WHITE, 170 - w / 2 - 5, y - 5, w + 10, 44) + rect('#1f3f94', 170 - w / 2, y, w, 34) + `<text x="170" y="${y + 26}" text-anchor="middle" font-family="Rethink" font-weight="700" font-size="25" fill="#fff">${t}</text>`

const ART = {
  taller: () => rect(TEAL, 6, 170, 328, 430) + rect(DEEP, -4, 150, 348, 26) + [0, 1, 2, 3].map((i) => poly(DEEP, [[6 + i * 82, 152], [6 + i * 82, 96], [88 + i * 82, 152]])).join('')
    + rect(WHITE, 34, 206, 272, 50) + [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${70 + i * 40}" cy="231" r="${i % 2 ? 9 : 14}" fill="${i % 2 ? RED : INK}"/>`).join('')
    + rect(WHITE, 34, 288, 272, 312) + rect(INK, 48, 302, 244, 298) + bars('panels', 2, YELLOW, INK, 62, 322, 216, 190) + rect(BRICK, 78, 540, 184, 16) + rect(BRICK, 96, 552, 14, 48) + rect(BRICK, 230, 552, 14, 48),
  idiomas: () => rect(ROSE, 6, 74, 328, 526) + rect(DARKRED, -4, 58, 348, 22) + rect(DARKRED, 6, 254, 328, 10) + rect(DARKRED, 6, 420, 328, 10)
    + greeting(58, 114, 'Ñ', RED, YELLOW) + greeting(198, 114, 'W', WHITE, TEAL) + greeting(58, 288, 'Ç', TEAL, WHITE) + greeting(198, 288, 'È', YELLOW, RED) + greeting(58, 458, 'Ğ', TEAL, INK)
    + rect(WHITE, 190, 446, 100, 154) + rect(DARKRED, 200, 456, 80, 144) + `<circle cx="266" cy="532" r="5" fill="${YELLOW}"/>`,
  trabajo1: () => rect(DEEP, 6, 166, 328, 434) + poly(DEEP, [[6, 168], [170, 84], [334, 168]]) + `<g transform="rotate(-27 170 76)">${tiles(-20, 68, 192, 12)}</g><g transform="rotate(27 170 76)">${tiles(168, 68, 192, 12)}</g>`
    + surround(WHITE, 250) + bars('lyre', 1, WHITE, '#0c2f2b', 35, 250) + plaque(198, 190, 'UIFCE') + rect(INK, 6, 548, 328, 52) + fern(60, 604, .9, TEAL),
  trabajo2: () => rect(WHITE, 6, 130, 328, 470) + rect(RED, -4, 112, 348, 24) + rect(RED, 6, 160, 328, 9) + surround(RED, 240) + bars('garden', 0, INK, '#a9d8d1', 35, 240) + plaque(188, 190, 'Cewas') + rect(RED, 6, 540, 328, 60) + fern(284, 604, 1, DEEP),
  logros: () => rect(RED, 6, 150, 328, 450) + rect(RED, 62, 112, 216, 50) + rect(YELLOW, 0, 146, 340, 12) + `<circle cx="170" cy="132" r="17" fill="${YELLOW}"/>` + surround(YELLOW, 236) + bars('butterfly', 1, YELLOW, '#2a0c0e', 35, 236) + rect(DARKRED, 6, 536, 328, 64),
  contacto: () => rect(INK, 6, 160, 328, 440) + rect(GREY, -4, 140, 348, 26) + rect(TEAL, 6, 190, 328, 9) + poly(WHITE, [[92, 600], [92, 330], [112, 282], [170, 258], [228, 282], [248, 330], [248, 600]]) + poly(YELLOW, [[106, 600], [106, 334], [124, 294], [170, 274], [216, 294], [234, 334], [234, 600]])
    + rect(INK, 166, 276, 8, 324) + `<circle cx="154" cy="462" r="7" fill="${INK}"/><circle cx="186" cy="462" r="7" fill="${INK}"/>` + rect(GREY, 268, 440, 36, 54) + `<circle cx="286" cy="467" r="9" fill="${RED}"/>`,
}
const [ventanilla, senselife, aquanova, posya] = HOUSES
const G = [
  { id: 'proyectos', name: 'Proyectos', houses: [ventanilla, senselife, aquanova, posya].map((h) => ({ key: h.scene, name: h.name, art: () => project(h), href: `#casa-${h.scene}` })) },
  { id: 'taller', name: 'Cómo trabajo', houses: [{ key: 'taller', art: ART.taller }, { key: 'idiomas', art: ART.idiomas }] },
  { id: 'experiencia', name: 'Experiencia', houses: [{ key: 'trabajo1', art: ART.trabajo1 }, { key: 'trabajo2', art: ART.trabajo2 }] },
  { id: 'logros', name: 'Logros', houses: [{ key: 'logros', art: ART.logros }] },
  { id: 'contacto', name: 'Contacto', houses: [{ key: 'contacto', art: ART.contacto }] },
]
const GAP = 1.05, EDGE = .32 // in house widths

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
const bench = (x, y, w, h) => [[x, y - h], [x + w, y - h], [x + w, y - h * .72], [x + w * .9, y - h * .72], [x + w * .9, y], [x + w * .8, y], [x + w * .8, y - h * .72], [x + w * .2, y - h * .72], [x + w * .2, y], [x + w * .1, y], [x + w * .1, y - h * .72], [x, y - h * .72]]
const SHAPES = {
  rect: ([x, y, w, h]) => box(x, y, w, h),
  arch: ([x, y, w, h]) => [...arc(x + w / 2, y + h * .48, w / 2, h * .48, 180, 360), [x + w, y + h], [x, y + h]],
  half: ([x, y, w, h]) => [[x, y], ...arc(x + w * .08, y + h / 2, w * .92, h / 2, -90, 90), [x, y + h]],
  disc: ([x, y, w, h]) => arc(x + w / 2, y + h / 2, w / 2, h / 2, 0, 350),
  leg: ([x, y, w, h]) => [[x, y], [x + w * .58, y], [x + w, y + h], [x + w * .44, y + h]],
}

// Letters as [x, y, width, height], and what each piece becomes. World pieces stand in the street and move with it.
const STAGE = { wide: [106.5, 34, 6], tall: [82, 90, 7] }
const PIECES = [
  { to: 'sun', shape: 'disc', color: WHITE, wide: [74.4, 0, 9.2, 9.2], tall: [35.2, 50, 11.6, 11.6], at: .3 },
  { to: 'farHill', shape: 'half', color: TEAL, end: MIST, wide: [59, 0, 12.5, 18.5], tall: [10.5, 50, 16, 22], at: 0 },
  { to: 'nearHill', shape: 'leg', color: TEAL, wide: [58.5, 16.5, 14.5, 17.5], tall: [10, 69.5, 18, 20.5], at: .06 },
  { to: 'aquanova', shape: 'half', color: RED, end: BRICK, wide: [85.5, 0, 21, 34], tall: [54, 50, 26, 40], at: .2, world: true },
  { to: 'taller', shape: 'rect', color: TEAL, wide: [52.5, 0, 8, 34], tall: [2, 50, 10, 40], at: .28, world: true },
  { to: 'ventanilla', shape: 'arch', color: RED, wide: [22, 3, 28, 31], tall: [36, 0, 44, 44], at: .12, world: true },
  { to: 'posya', shape: 'rect', color: INK, wide: [0, 0, 8, 34], tall: [2, 0, 11, 44], at: .24, world: true },
  { to: 'lamp', shape: 'rect', color: INK, wide: [75, 11, 8, 23], tall: [36, 63, 10, 27], at: .34, world: true },
  { to: 'bench', shape: 'rect', color: INK, wide: [6.5, 13, 9.5, 8], tall: [11, 17, 13, 10], at: .32, world: true },
  { to: 'road', shape: 'rect', color: INK, end: '#5d5b57', wide: [6.5, 0, 13.5, 8.6], tall: [11, 0, 18, 11], at: .08 },
]
const BODY = { // the plain wall of each house, before its details appear
  ventanilla: [[6, 600], [6, 152], [170, 62], [334, 152], [334, 600]], aquanova: box(6, 206, 328, 394), posya: box(6, 114, 328, 486), taller: box(6, 152, 328, 448),
}

/* ---------- build the drawing once ---------- */
const svg = $('#lienzo')
const wobble = PIECES.map(() => Array.from({ length: N }, () => [(rnd() - .5) * 2.4, (rnd() - .5) * 2.4]))
const piece = (i) => `<polygon class="papel" data-piece="${i}"/>`
const all = G.flatMap((g) => g.houses)
const tree = (x, s, c, d) => `<g class="arbol" data-x="${x}" data-s="${s}">${rect('#6b3a22', -9, -120, 18, 120)}${poly(c, [[-70, -110], [-84, -190], [-40, -262], [10, -290], [62, -250], [82, -180], [64, -112], [0, -92]], 4)}${poly(d, [[-30, -140], [-36, -196], [6, -236], [44, -196], [36, -140]], 3)}</g>`
svg.innerHTML = `<defs><clipPath id="corte"><rect id="corte-r"/></clipPath></defs>${piece(0)}${piece(1)}<path id="iglesia" class="papel" fill="${WHITE}" d="M-19 26V-10h7V-22l5-9 5 9v12l14-7 14 7v36z"/>${piece(2)}
  <g id="mundo"><g id="arboles">${G.slice(1).map((g, i) => tree(i, .5, i % 2 ? MIST : DEEP, i % 2 ? DEEP : TEAL) + tree(i + .001, .36, i % 2 ? DEEP : MIST, i % 2 ? TEAL : DEEP)).join('')}</g></g>
  <g id="paredes">${[3, 4, 5, 6].map(piece).join('')}</g>
  <g id="retrato" clip-path="url(#corte)"><image href="../img/portrait.webp"/></g>
  <g id="casas">${all.map((h) => { const inner = `<g class="fachada">${h.art()}</g>`; return `<g class="casa" data-key="${h.key}">${h.href ? `<a href="${h.href}" aria-label="${h.name}">${inner}</a>` : inner}</g>` }).join('')}</g>
  ${piece(9)}${piece(8)}${piece(7)}
  <g id="luces">${G.slice(1).map(() => `<g class="luz"><path class="palo" fill="${INK}"/><path fill="${INK}" d="M-16 0h32l-7-34h-18z"/><circle cy="4" r="9" fill="${YELLOW}"/></g>`).join('')}</g>
  <g id="cuerda"><path fill="none" stroke="${INK}" stroke-width="2.5"/>${['../letter/photo-1.jpg', '../letter/photo-2.jpg'].map((f) => `<g class="foto papel"><rect x="-31" width="62" height="70" fill="#fff"/><image href="${f}" x="-26" y="5" width="52" height="50" preserveAspectRatio="xMidYMid slice"/><rect x="-3" y="-7" width="6" height="14" fill="${RED}"/></g>`).join('')}</g>
  <g id="placas">${G.map((g) => `<g class="placa papel"><rect rx="4" fill="#1f3f94" stroke="#fff" stroke-width="2.5"/><text text-anchor="middle" fill="#fff" font-family="Rethink" font-weight="700" font-size="19" dy="6.500">${g.name}</text></g>`).join('')}</g>`.replace('6.500', '6.5')
const polys = PIECES.map((_, i) => svg.querySelector(`[data-piece="${i}"]`))
const casas = [...svg.querySelectorAll('.casa')], arboles = [...svg.querySelectorAll('.arbol')], luces = [...svg.querySelectorAll('.luz')], placas = [...svg.querySelectorAll('.placa')], fotos = [...svg.querySelectorAll('.foto')]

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
  W = innerWidth; H = $('#escena').clientHeight
  const wide = W > 820, key = wide ? 'wide' : 'tall', [nw, nh, head] = STAGE[key]
  const intro = $('#intro').offsetHeight + (wide ? 70 : 44)
  // The name fills the space between the menu and the introduction.
  u = Math.min((W - (wide ? 100 : 36)) / nw, (H - 74 - intro) / (nh + head))
  ox = (W - nw * u) / 2; oy = 74 + head * u + Math.max(0, H - 74 - intro - (nh + head) * u) / 2
  // The street: the first group and the start of the second are in view when it arrives.
  w = Math.max(150, Math.min(W / (wide ? 6.7 : 2.15), H * (wide ? .36 : .27), 270)); s = w / 340
  ground = H - (wide ? 92 : 86)
  let x = w * EDGE
  G.forEach((g, i) => {
    if (i) { plan[`gap${i}`] = x + w * GAP / 2; x += w * GAP }
    g.x0 = x
    for (const h of g.houses) { h.x = x; x += w }
    g.x1 = x
  })
  // Room to walk a little past the last house, so the menu can tell the last two groups apart.
  const [l, c] = G.slice(-2).map((g) => (g.x0 + g.x1) / 2)
  streetW = Math.max(x + w * EDGE, (l + c) / 2 + W / 2 + w * .3)
  pan = Math.max(0, streetW - W); morph = H * 1.5
  $('#viaje').style.height = `${H + morph + H * .2 + pan + H * .3}px`
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`)

  const px = ([x, y, pw, ph]) => [ox + x * u, oy + y * u, pw * u, ph * u]
  const local = (key, pts) => { const h = all.find((q) => q.key === key); return pts.map(([x, y]) => [h.x + x * s, ground + (y - 600) * s]) }
  const r = Math.min(W, H) * .062, g1 = plan.gap1
  const peak = ground - 600 * s
  const targets = {
    sun: arc(W * (wide ? .8 : .78), Math.max(110 + r, peak * (wide ? .42 : .62)), r, r, 0, 350),
    farHill: hill(-30, W + 40 + pan * .03, ground, [.02, .1, -.02, .17, .06, .2, .08].map((k) => peak + H * (.1 - k * (wide ? 1.05 : .6)))),
    nearHill: hill(-30, W + 40 + pan * .06, ground, [.0, .08, .02, .1, .03, .09].map((k) => peak + H * (.17 - k))),
    ventanilla: local('ventanilla', BODY.ventanilla), aquanova: local('aquanova', BODY.aquanova), posya: local('posya', BODY.posya), taller: local('taller', BODY.taller),
    lamp: box(g1 - 3.5, ground - 330 * s, 7, 330 * s),
    bench: bench(g1 + w * .07, ground, w * .38, 62 * s),
    road: box(-30, ground, W * 1.4, H - ground + 30),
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
  const mid = ground + (H - ground) / 2
  G.forEach((g, i) => {
    const t = placas[i].querySelector('text'), half = t.getComputedTextLength() / 2 + 16, box_ = placas[i].querySelector('rect')
    for (const [k, v] of Object.entries({ x: -half, y: -19, width: half * 2, height: 38 })) box_.setAttribute(k, v)
    plan[g.id] = { x0: g.x0 + half, x1: g.x1 - half, y: mid }
  })
  const L = G[3], a = [L.x1 - 6 * s, ground - 400 * s], b = [plan.gap4, ground - 318 * s]
  // The photos of the wins hang between their house and the next lamp post.
  svg.querySelector('#cuerda > path').setAttribute('d', `M${a}Q${(a[0] + b[0]) / 2} ${Math.max(a[1], b[1]) + 34 * s} ${b}`)
  plan.fotos = [.27, .74].map((t) => [a[0] + (b[0] - a[0]) * t, (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * (Math.max(a[1], b[1]) + 34 * s) + t * t * b[1]])
  render()
}

/* ---------- one frame, from how far the page has scrolled ---------- */
const clamp = (v) => Math.max(0, Math.min(1, v))
const ease = (t) => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const pop = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2)
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const blend = (a, b, t) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t))})`
function render() {
  const y = scrollY
  let p = clamp(y / morph)
  if (still.matches) p = p > .35 ? 1 : 0
  const walk = clamp((y - morph - H * .2) / (pan || 1)) * pan
  PIECES.forEach((q, i) => {
    const t = ease(clamp((p - .06 - q.at * .5) / .56)), a = from[i], b = to[i], shift = q.world ? walk : q.to === 'farHill' ? walk * .03 : q.to === 'nearHill' ? walk * .06 : 0
    // On the way, a piece tips over a little, as paper does.
    const swing = q.to === 'road' ? 0 : Math.sin(t * Math.PI) * (i % 2 ? .22 : -.22), c = Math.cos(swing), n = Math.sin(swing)
    let cx = 0, cy = 0
    const pts = a.map(([ax, ay], k) => { const v = [ax + (b[k][0] - ax) * t, ay + (b[k][1] - ay) * t]; cx += v[0]; cy += v[1]; return v })
    cx /= N; cy /= N
    const rough = 1 - t * .75
    polys[i].setAttribute('points', pts.map(([vx, vy], k) => { const dx = vx - cx, dy = vy - cy; return `${(cx + dx * c - dy * n - shift + wobble[i][k][0] * rough * .5).toFixed(1)},${(cy + dx * n + dy * c + wobble[i][k][1] * rough * .5).toFixed(1)}` }).join(' '))
    polys[i].setAttribute('fill', q.end ? blend(q.color, q.end, t) : q.color)
  })
  // The portrait steps down behind the arch before the arch leaves.
  const bow = ease(clamp(p / .13))
  svg.querySelector('#retrato').firstElementChild.setAttribute('y', face.y + bow * face.h * 1.05)
  svg.querySelector('#retrato').style.display = bow === 1 ? 'none' : ''

  const grown = new Set(['ventanilla', 'aquanova', 'posya', 'taller'])
  all.forEach((h, i) => {
    const el = casas[i], own = grown.has(h.key), t = own ? clamp((p - .84) / .07) : clamp((p - .74 - (i % 4) * .025) / .15)
    el.style.visibility = t > 0 ? 'visible' : 'hidden'
    el.style.opacity = own ? t : 1
    el.setAttribute('transform', `translate(${(h.x - walk).toFixed(1)} ${ground}) scale(${s} ${(own ? s : s * pop(t)).toFixed(4)}) translate(0 -600)`)
  })
  const rise = (k) => pop(clamp((p - .72 - k * .02) / .16))
  arboles.forEach((el, i) => {
    const gap = Math.floor(i / 2) + 1, k = s * (i % 2 ? .82 : 1.12), x = plan[`gap${gap}`] + (i % 2 ? .34 : -.3) * w
    el.setAttribute('transform', `translate(${(x - walk).toFixed(1)} ${ground}) scale(${k} ${(k * rise(gap)).toFixed(4)})`)
  })
  luces.forEach((el, i) => {
    const t = i ? rise(i) : clamp((p - .86) / .06), x = plan[`gap${i + 1}`] - walk
    el.style.opacity = t > 0 ? 1 : 0
    el.setAttribute('transform', `translate(${x.toFixed(1)} ${(ground - 330 * s * (i ? t : 1)).toFixed(1)}) scale(${(.75 * (i ? 1 : pop(t))).toFixed(3)})`)
    el.firstElementChild.setAttribute('d', i ? `M-4 0h8v${330 * s / .75}h-8z` : '')
  })
  const late = clamp((p - .86) / .1)
  svg.querySelector('#iglesia').setAttribute('transform', `translate(${(plan.church[0] - walk * .03).toFixed(1)} ${plan.church[1] + (W > 820 ? 8 : 0) - (1 - pop(late)) * -60}) scale(${W > 820 ? 1.35 : .8})`)
  svg.querySelector('#iglesia').style.opacity = late > 0 ? 1 : 0
  svg.querySelector('#cuerda').style.opacity = late
  svg.querySelector('#cuerda').setAttribute('transform', `translate(${(-walk).toFixed(1)} 0)`)
  fotos.forEach((el, i) => el.setAttribute('transform', `translate(${plan.fotos[i]}) rotate(${i ? 4 : -5}) scale(${s * 1.7})`))
  // Each street sign stays in view for as long as its group does.
  placas.forEach((el, i) => { const { x0, x1, y: yy } = plan[G[i].id], x = Math.max(x0 - walk, Math.min(x1 - walk, W / 2)); el.style.opacity = late; el.setAttribute('transform', `translate(${x.toFixed(1)} ${yy + (1 - pop(late)) * 50})`) })
  $('#intro').style.opacity = 1 - clamp((p - .02) / .1)
  $('#intro').style.visibility = p > .13 ? 'hidden' : 'visible'
  $('#llegada').style.opacity = clamp((p - .88) / .1)

  // Which group is in the middle of the screen?
  const here = p < .9 ? null : y > $('#proyectos').offsetTop - H / 2 ? 'proyectos' : G.reduce((best, g) => (Math.abs((g.x0 + g.x1) / 2 - walk - W / 2) < Math.abs((best.x0 + best.x1) / 2 - walk - W / 2) ? g : best)).id
  for (const a of $('#menu').children) a.dataset.id === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
}

/* ---------- menu, houses that open below, keyboard ---------- */
$('#menu').innerHTML = G.map((g) => `<a href="#${g.id}" data-id="${g.id}">${g.name}</a>`).join('')
const go = (top) => scrollTo({ top, behavior: still.matches ? 'auto' : 'smooth' })
const seat = (x) => morph + H * .2 + Math.max(0, Math.min(pan, x - W / 2))
$('#menu').addEventListener('click', (e) => {
  const g = G.find((q) => q.id === e.target.dataset.id)
  if (!g) return
  e.preventDefault()
  go(seat((g.x0 + g.x1) / 2))
})
const street = $('#street')
street.innerHTML = HOUSES.map(houseHTML).join('')
const windows = [...street.querySelectorAll('.window')]
windows.forEach((win, i) => hang(win, HOUSES[i].design, 0))
street.addEventListener('click', (e) => { const win = e.target.closest('.window'); if (win) toggle(win) })
followSun(windows)
svg.addEventListener('click', (e) => {
  const a = e.target.closest('a')
  if (!a) return
  e.preventDefault()
  const house = $(a.getAttribute('href')), win = house.querySelector('.window')
  $('#proyectos').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' })
  street.scrollTo({ left: house.offsetLeft - street.clientWidth * .1 })
  win.focus({ preventScroll: true })
  setTimeout(() => toggle(win, true), still.matches ? 0 : 900)
})

let queued = false
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; render() }) } }, { passive: true })
addEventListener('resize', measure)
document.fonts.load('700 19px Rethink').then(measure)
measure()
