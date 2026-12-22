// A letter that opens: the envelope turns over, the sheet slides out, unfolds, and is written in the language of its stamp.
const $ = (s) => document.querySelector(s)
const desk = $('#desk'), letter = $('#letter'), text = $('#text'), franked = $('#franked')
const still = matchMedia('(prefers-reduced-motion: reduce)')
const SVG = (markup) => `url("data:image/svg+xml,${encodeURIComponent(markup)}")`

const root = document.documentElement.style
root.setProperty('--grain', SVG('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .08  0 0 0 .55 -.2"/></filter><rect width="240" height="240" filter="url(#n)" opacity=".34"/></svg>'))
root.setProperty('--lining', SVG('<svg xmlns="http://www.w3.org/2000/svg" width="92" height="64" font-family="Arial" font-weight="900" font-size="25" fill="#ffd84d"><text x="4" y="26">ñ</text><text x="34" y="26">ç</text><text x="64" y="26">è</text><text x="19" y="57">ğ</text><text x="51" y="57">i</text></svg>'))

/* ---------- the five languages: same first line, then a different chapter ---------- */
const LANGS = {
  es: { name: 'Español', hi: 'Hola,', body: ['Soy Farid. Diseño interfaces y después las construyo.', 'El español es mi punto de partida. Los otros cuatro idiomas llegaron después, uno por uno.'], ground: '#ffd84d', base: '#c52929', accent: '#141414', scrap: '#fff', glyph: 'N', mark: 'M22 21c5-10 12-9 18-5s11 4 15-3l6 5c-6 11-14 11-21 7s-9-4-12 2z' },
  en: { name: 'English', hi: 'Hello,', body: ['I’m Farid. I design interfaces, and then I build them.', 'English was the first language I learned, at school. I was pretty good at it.'], ground: '#3aa89c', base: '#fff', accent: '#ffd84d', scrap: '#17564f', glyph: 'ı', mark: 'M30 17l10-8 11 7-2 13-12 2z' },
  fr: { name: 'Français', hi: 'Bonjour,', body: ['Je suis Farid. Je conçois des interfaces, puis je les construis.', 'J’ai appris le français à l’université, grâce à un programme. Et là, coup de foudre.'], ground: '#fbfaf6', base: '#3aa89c', accent: '#c52929', scrap: '#ffd84d', glyph: 'C', low: true, mark: 'M37 68l9 1-2 6c9 0 12 6 8 12-4 5-13 6-20 2l3-6c5 2 9 2 10-1s-5-4-11-3z' },
  it: { name: 'Italiano', hi: 'Ciao,', body: ['Sono Farid. Progetto interfacce e poi le costruisco.', 'Dopo il francese ho continuato con l’italiano. È stato amore anche questa volta.'], ground: '#c52929', base: '#ffd84d', accent: '#fff', scrap: '#8f1a1f', glyph: 'E', mark: 'M25 9l16-2 11 17-9 1z' },
  tr: { name: 'Türkçe', hi: 'Merhaba,', body: ['Ben Farid. Arayüzler tasarlıyorum, sonra da onları geliştiriyorum.', 'Türkçeyi üniversitede karşıma çıkan bir fırsat sayesinde öğrendim.'], ground: '#141414', base: '#3aa89c', accent: '#ffd84d', scrap: '#2c2c2c', glyph: 'G', mark: 'M22 9l9-2c2 9 16 9 18 0l9 2c-3 19-33 19-36 0z' },
}
const PERFORATION = (() => { // the paper with a row of holes bitten out of each edge
  let holes = ''
  for (let i = 0; i <= 10; i++) holes += `<circle cx="${i * 8}" cy="0" r="2.5"/><circle cx="${i * 8}" cy="100" r="2.5"/>`
  for (let i = 0; i <= 12; i++) holes += `<circle cx="0" cy="${i * 8.333}" r="2.5"/><circle cx="80" cy="${i * 8.333}" r="2.5"/>`
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><mask id="perf"><path fill="#fff" d="M0 0h80v100H0z"/><g>${holes}</g></mask><filter id="cut" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx=".6" dy="1.6" stdDeviation="1" flood-opacity=".45"/></filter></svg>`
})()
document.body.insertAdjacentHTML('beforeend', PERFORATION)
const stamp = (k) => {
  const l = LANGS[k]
  return `<span class="stamp"><svg viewBox="0 0 80 100" aria-hidden="true"><g mask="url(#perf)"><path fill="#fff" d="M0 0h80v100H0z"/><path fill="${l.ground}" d="M6 6h68v88H6z"/>
    <path fill="${l.scrap}" filter="url(#cut)" d="M6 ${l.low ? 58 : 66}l24-9 21 6 23-12v51H6z"/>
    <text x="40" y="${l.low ? 70 : 86}" text-anchor="middle" font-family="Rethink" font-weight="800" font-size="66" fill="${l.base}" filter="url(#cut)">${l.glyph}</text>
    <path fill="${l.accent}" filter="url(#cut)" transform="translate(0 ${l.low ? 0 : 5})" d="${l.mark}"/></g></svg></span>`
}
const today = new Intl.DateTimeFormat('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()).replace(/ de |\./g, ' ').replace(/\s+/g, ' ').toUpperCase()
const postmark = (id) => `<svg class="mark" viewBox="0 0 200 84" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
  <path d="M0 22q12-9 24 0t24 0 24 0 24 0 24 0M0 36q12-9 24 0t24 0 24 0 24 0 20 0M0 50q12-9 24 0t24 0 24 0 24 0 20 0M0 64q12-9 24 0t24 0 24 0 24 0 24 0"/>
  <circle cx="156" cy="42" r="39"/><circle cx="156" cy="42" r="24"/><path id="${id}" stroke="none" d="M127 42a29 29 0 0 1 58 0"/><path id="${id}b" stroke="none" d="M121.5 42a34.5 34.5 0 0 0 69 0"/>
  <g fill="currentColor" stroke="none" font-family="Rethink" font-weight="800" font-size="10.5" text-anchor="middle"><text letter-spacing="1"><textPath href="#${id}" startOffset="50%">BOGOTÁ</textPath></text><text letter-spacing=".6"><textPath href="#${id}b" startOffset="50%">COLOMBIA</textPath></text>
  <text x="156" y="40" font-size="11">${today.split(' ').slice(0, 2).join(' ')}</text><text x="156" y="52" font-size="11">${today.split(' ')[2] ?? ''}</text></g></svg>`

$('.postage').innerHTML = Object.keys(LANGS).map(stamp).join('') + postmark('pm0')
$('#stamps').innerHTML = Object.entries(LANGS).map(([k, l]) => `<button data-lang="${k}" lang="${k}" aria-pressed="false">${stamp(k)}<span>${l.name}</span></button>`).join('')

/* ---------- pose: everything on the desk is a function of these numbers ---------- */
const CLOSED = { flip: 0, flap: 0, out: 0, settle: 0, top: 0, low: 0, prints: 0, turn: 0 }
const S = { ...CLOSED }
const mix = (a, b, t) => a + (b - a) * t
const clamp = (v) => Math.max(0, Math.min(1, v))
let W = 0, H = 0, u = 560, lh = 0, wide = true
const parts = { back: $('.back'), flap: $('.flap'), pocket: $('.pocket'), front: $('.front') }
const prints = [$('#print1'), $('#print2')].map((el) => ({ el, dx: 0, dy: 0 }))

function measure() {
  W = desk.clientWidth; H = desk.clientHeight; wide = W >= 900
  u = wide ? Math.min(W * .42, (H - 56) / 1.36) : Math.min(W * .87, (H - 230) / 1.62, 560)
  lh = u * (wide ? 1.36 : 1.62)
  root.setProperty('--u', `${u}px`)
  root.setProperty('--lh', `${lh}px`)
  root.setProperty('--size', wide ? .045 : .048)
  pose()
}

function pose() {
  const ew = u * 1.1, eh = u * .7, cx = W / 2, cy = H * (wide ? .5 : .46)
  // Envelope: middle of the desk, dips while the sheet leaves, then rests behind it.
  const rest = wide ? { x: cx - u * .74, y: H * .66, r: -11 } : { x: cx - u * .06, y: u * .56, r: -5 }
  const ex = mix(cx, rest.x, S.settle), ey = mix(cy + S.out * eh * .42, rest.y, S.settle), er = mix(-2.5, rest.r, S.settle)
  const env = `translate(${ex - ew / 2}px, ${ey - eh / 2}px) rotate(${er}deg)`
  const turned = S.flip > .5
  const lift = 1 + Math.sin(S.flip * Math.PI) * .05
  const spin = `perspective(1600px) scale(${lift}) rotateY(${turned ? (S.flip - 1) * 180 : S.flip * 180}deg)`
  parts.front.style.transform = parts.back.style.transform = parts.pocket.style.transform = `${env} ${spin}`
  parts.front.style.visibility = turned ? 'hidden' : 'visible'
  for (const k of ['back', 'flap', 'pocket']) parts[k].style.visibility = turned ? 'visible' : 'hidden'

  const a = S.flap * 180
  parts.flap.style.transform = `${env} ${spin} translateY(-50%) rotateX(${a}deg) translateY(50%)`
  parts.flap.style.zIndex = a > 90 ? 1 : 5
  parts.flap.querySelector('.inside').style.visibility = turned && a > 90 ? 'visible' : 'hidden'
  for (const s of ['.outside', 'img']) parts.flap.querySelector(s).style.visibility = turned && a <= 90 ? 'visible' : 'hidden'

  // Sheet: folded in thirds inside the pocket, straight up, then down on the desk above everything.
  const lx = mix(ex, wide ? cx + u * .06 : cx, S.settle)
  const inside = cy + eh * .05, above = cy + eh * .42 - eh / 2 - lh / 6 - 6
  const ly = mix(mix(inside, above, S.out), wide ? H / 2 : (H - 112 - lh) * .82 + lh / 2, S.settle)
  letter.style.transform = `translate(${lx - u / 2}px, ${ly - lh / 2}px) perspective(1800px) rotate(${mix(-2.5, wide ? 1 : 0, S.settle)}deg) scale(${mix(.96, 1, S.settle)}) rotateY(${S.turn > .5 ? (S.turn - 1) * 180 : S.turn * 180}deg)`
  letter.style.zIndex = S.out >= 1 ? 6 : 2
  letter.style.visibility = turned && S.flip === 1 ? 'visible' : 'hidden'
  const top = letter.querySelector('.top'), low = letter.querySelector('.low')
  low.style.transform = `translateZ(.2px) rotateX(${(1 - S.low) * 179.5}deg)`
  top.style.transform = `translateZ(.4px) rotateX(${(1 - S.top) * -179}deg)`
  low.style.setProperty('--shade', Math.sin(S.low * Math.PI) * .3 + (1 - S.low) * .05)
  top.style.setProperty('--shade', Math.sin(S.top * Math.PI) * .16 + (1 - S.top) * .03)

  // Photo prints slip out of the envelope once it has settled.
  const spots = wide
    ? [{ x: cx - u * .88, y: H * .3, r: -7 }, { x: cx - u * .8, y: H * .64, r: 6 }]
    : [{ x: W * .76, y: 92, r: 8 }, { x: W * .3, y: 104, r: -9 }]
  prints.forEach((p, i) => {
    const t = clamp(S.prints * 1.35 - i * .35), s = spots[i], w = u * .42, h = p.el.offsetHeight
    p.el.style.transform = `translate(${mix(ex, s.x, t) + p.dx - w / 2}px, ${mix(ey, s.y, t) + p.dy - h / 2}px) rotate(${mix(er, s.r, t)}deg)`
    p.el.style.visibility = S.prints > 0 ? 'visible' : 'hidden'
    p.el.style.zIndex = p.z ?? 3
  })
  parts.back.style.zIndex = 1
  parts.pocket.style.zIndex = 4
  parts.front.style.zIndex = 5
}

const inOut = (t) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
const settleEase = (t) => 1 - (1 - t) ** 3
function tween(to, ms, ease = inOut) {
  const from = Object.fromEntries(Object.keys(to).map((k) => [k, S[k]]))
  return new Promise((done) => {
    const t0 = performance.now()
    const step = (now) => {
      const t = still.matches ? 1 : clamp((now - t0) / ms)
      for (const k in to) S[k] = t === 1 ? to[k] : mix(from[k], to[k], ease(t))
      pose()
      t < 1 ? requestAnimationFrame(step) : done()
    }
    requestAnimationFrame(step)
  })
}

/* ---------- writing: each word is uncovered left to right, at the speed of a pen ---------- */
let lang = 'en', job = 0
const words = (s) => s.split(' ').map((w) => `<span>${w}</span>`).join(' ')
function setText(k) {
  const l = LANGS[k]
  lang = k
  text.lang = k
  text.style.fontFamily = `Hand-${k}`
  text.innerHTML = `<p class="hi">${words(l.hi)}</p>${l.body.map((p) => `<p>${words(p)}</p>`).join('')}<p class="sign">Farid</p>`
  text.querySelector('.sign').innerHTML = '<span>Farid</span>'
  franked.innerHTML = stamp(k) + postmark('pm1')
  for (const b of document.querySelectorAll('#stamps button')) b.setAttribute('aria-pressed', b.dataset.lang === k)
}
function write() {
  if (still.matches) return
  const spans = [...text.querySelectorAll('span')]
  const pace = u * .00125 // px per ms
  let at = 250
  franked.querySelector('.mark').animate([{ opacity: 0, transform: 'scale(1.5)' }, { opacity: .75, transform: 'scale(1)' }], { duration: 170, delay: 120, easing: 'ease-in', fill: 'backwards' })
  for (const s of spans) {
    const big = s.parentElement.className ? .75 : 1
    const ms = Math.max(70, s.offsetWidth / pace * big)
    s.animate([{ clipPath: 'inset(-60% 112% -60% -12%)' }, { clipPath: 'inset(-60% -12% -60% -12%)' }], { duration: ms, delay: at, fill: 'backwards' })
    at += ms + (/[.,]$/.test(s.textContent) ? 170 : 25)
  }
}

async function open() {
  if (desk.classList.contains('busy') || desk.classList.contains('read')) return
  desk.classList.add('busy')
  await document.fonts.load(`300 20px Hand-${lang}`)
  setText(lang)
  text.style.visibility = franked.style.visibility = 'hidden'
  await tween({ flip: 1 }, 850)
  await tween({ flap: 1 }, 650)
  await tween({ out: 1 }, 800)
  await tween({ settle: 1 }, 800)
  tween({ prints: 1 }, 1100, settleEase)
  await tween({ low: 1 }, 520)
  await tween({ top: 1 }, 560)
  text.style.visibility = franked.style.visibility = 'visible'
  desk.classList.replace('busy', 'read')
  write()
  if (document.activeElement === parts.front || document.activeElement === document.body) $(`#stamps [data-lang=${lang}]`).focus({ preventScroll: true })
}
async function close() {
  if (desk.classList.contains('busy')) return
  job++ // drop a page turn that is still in the air
  desk.classList.replace('read', 'busy')
  text.style.visibility = franked.style.visibility = 'hidden'
  await tween({ top: 0, prints: 0, turn: 0 }, 420)
  await tween({ low: 0 }, 380)
  prints.forEach((p) => { p.dx = p.dy = 0; p.z = 3 })
  await tween({ settle: 0 }, 600)
  await tween({ out: 0 }, 550)
  await tween({ flap: 0 }, 420)
  await tween({ flip: 0 }, 650)
  desk.classList.remove('busy')
  parts.front.focus({ preventScroll: true })
}
async function translate(k) {
  const mine = ++job
  await document.fonts.load(`300 20px Hand-${k}`)
  if (mine !== job) return
  await tween({ turn: .5 }, 240, (t) => t * t)
  if (mine !== job) return
  setText(k)
  text.style.visibility = 'hidden'
  await tween({ turn: 1 }, 300, settleEase)
  if (mine !== job) return
  S.turn = 0
  pose()
  text.style.visibility = 'visible'
  write()
}

parts.front.addEventListener('click', open)
$('#again').addEventListener('click', close)
$('#stamps').addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (b && b.dataset.lang !== lang && desk.classList.contains('read')) translate(b.dataset.lang)
})

let topmost = 6
for (const p of prints) {
  p.el.addEventListener('pointerdown', (e) => {
    p.el.setPointerCapture(e.pointerId)
    p.grab = [e.clientX - p.dx, e.clientY - p.dy]
    p.z = ++topmost
    pose()
  })
  p.el.addEventListener('pointermove', (e) => {
    if (!p.grab) return
    p.dx = e.clientX - p.grab[0]; p.dy = e.clientY - p.grab[1]
    pose()
  })
  for (const end of ['pointerup', 'pointercancel']) p.el.addEventListener(end, () => { p.grab = null })
}
if (matchMedia('(pointer: coarse)').matches) $('#hint').textContent = 'Tap the envelope to open it'
addEventListener('resize', measure)
measure()
