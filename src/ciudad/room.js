// The room behind a window: it grows until it fills the screen, its bars open, and a project, a job or a win is behind them.
import { BLUE, DARKRED, DEEP, EARTH, INK, NAVY, RED, WHITE, YELLOW, shut } from './rejas/houses.js'
import { govNew, govOld } from './gov.js'
import { closed, opened } from './back.js'
import { openCase } from './case.js'
import { card } from './contact.js'
import { TEXTS } from './texts.js'
import { WORK_TEXTS, rack, view, words } from './work.js'

const still = matchMedia('(prefers-reduced-motion: reduce)')
const LOOK = { // wall, base of the wall, window frame, text
  ventanilla: { wall: RED, base: DARKRED, frame: WHITE, ink: WHITE },
  senselife: { wall: WHITE, base: BLUE, frame: BLUE, ink: INK, link: 'https://github.com/10scar/sistemas-de-informacion-senselife', built: 'FastAPI, WebSockets, PostgreSQL' },
  aquanova: { wall: WHITE, base: DEEP, frame: DEEP, ink: INK, open: DEEP, link: 'https://github.com/cristoferOrdonez/Aquanova-FrontEnd', built: 'React, Node.js, GIS' },
  posya: { wall: YELLOW, base: RED, frame: WHITE, ink: INK, link: 'https://github.com/YonyChaparro/JavaLi', built: 'React, Electron, SQLite' },
  uifce: { wall: WHITE, base: DEEP, frame: DEEP, ink: INK, open: DEEP },
  cewas: { wall: RED, base: DARKRED, frame: WHITE, ink: WHITE },
  professionals: { wall: YELLOW, base: BLUE, frame: WHITE, ink: INK },
  contest: { wall: BLUE, base: NAVY, frame: WHITE, ink: WHITE },
  hackathon: { wall: RED, base: DARKRED, frame: WHITE, ink: WHITE },
  taller: { wall: BLUE, base: NAVY, frame: WHITE, ink: WHITE },
  contacto: { wall: WHITE, base: BLUE, frame: EARTH, ink: INK },
}
const room = document.createElement('dialog')
room.id = 'cuarto'
room.innerHTML = `<div class="casa"><div class="pared"><div class="alero"></div><div class="zocalo"></div></div>
  <button class="boton cerrar" type="button"></button>
  <div class="contenido">
    <div class="vista"><div class="marco"><div class="window" data-i="cuarto"><div class="scene"></div><span class="glass"></span><span class="leaf l"></span><span class="leaf r"></span></div></div><div class="cambio"></div></div>
    <div class="ficha"></div>
  </div></div>`
document.body.append(room)
const $ = (s) => room.querySelector(s)
const win = $('.window'), wait = (ms) => new Promise((done) => setTimeout(done, still.matches ? 0 : ms))
let row = [], now = 0, from = null, moves = [], turn = 0

function fill(i) {
  now = i
  const h = row[i], look = LOOK[h.scene], t = TEXTS[document.documentElement.lang].room, next = row[(i + 1) % row.length], story = t.stories[h.scene]
  for (const [k, v] of Object.entries({ wall: look.wall, base: look.base, frame: look.frame, ink: look.ink, white: look.wall, bars: h.bars, open: look.open ?? h.bars, glass: h.glass })) room.style.setProperty(`--${k}`, v)
  room.setAttribute('aria-label', h.name)
  shut(win, h)
  $('.cerrar').textContent = t.close
  room.classList.toggle('puerta', Boolean(h.inside))
  room.classList.toggle('taller', h.scene === 'taller')
  if (h.scene === 'taller') {
    const w = WORK_TEXTS[document.documentElement.lang]
    $('.cambio').innerHTML = rack(w)
    $('.ficha').innerHTML = `<h2>${h.name}</h2><p class="metodo">${w.method}</p><div class="paso" aria-live="polite"></div>`
    return step(0)
  }
  if (h.inside) {
    $('.cambio').innerHTML = ''
    $('.scene').innerHTML = h.inside()
    $('.ficha').innerHTML = card(t.contact, TEXTS[document.documentElement.lang].cv)
    return
  }
  const first = h.scene === 'ventanilla'
  $('.cambio').innerHTML = first ? `<button type="button" data-old="1" aria-pressed="false">${t.before}</button><button type="button" aria-pressed="true">${t.after}</button>` : ''
  if (first) portal(false)
  else $('.scene').innerHTML = `<img src="${h.picture ?? `ciudad/${h.scene}.webp`}" alt="${story?.scene ?? h.name}" class="${h.scene}">`
  const onwards = `<button class="siguiente" type="button">${t.next}: <span lang="${next.lang ?? 'es'}" translate="no">${next.name}</span></button>`
  $('.ficha').innerHTML = `<h2 lang="${h.lang ?? 'es'}" translate="no">${h.name}</h2>` + (story ? `<p class="cargo">${story.role}</p><p class="nota">${story.when}<br>${story.where}</p>
    <ul>${story.did.map((d) => `<li>${d}</li>`).join('')}</ul><div class="acciones">${onwards}</div>` : `<p class="cargo">${t.roles[h.scene]}</p><p>${t.about[h.scene]}</p>
    ${first ? `<dl>${t.facts.map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl><p class="nota">${t.note}</p>` : `<p class="nota">${t.built} ${look.built}</p>`}
    <div class="acciones">${first ? `<button class="boton estudio" type="button">${t.read}</button>` : `<a class="boton" href="${look.link}" target="_blank" rel="noopener" aria-describedby="pestana">${t.code}</a>`}${onwards}</div>`)
}
// One step of the workshop: its tool lights up, the window shows it and the words tell it.
function step(i) {
  const w = WORK_TEXTS[document.documentElement.lang]
  $('.scene').innerHTML = view(i, w.phases[i][2])
  $('.paso').innerHTML = words(w, i)
  for (const b of room.querySelectorAll('.tablero button')) b.setAttribute('aria-pressed', Number(b.dataset.step) === i)
}
function portal(old) {
  const t = TEXTS[document.documentElement.lang].room
  $('.scene').innerHTML = `<div class="gov${old ? ' old' : ''}" role="img" aria-label="${old ? t.old : t.now}">${old ? govOld : govNew}</div>`
  for (const b of room.querySelectorAll('.cambio button')) b.setAttribute('aria-pressed', Boolean(b.dataset.old) === old)
}

// Move the frame between its place in the room and the small window it came from, with the wall spreading behind it.
function travel(back) {
  if (still.matches) return
  const a = from(), b = win.getBoundingClientRect(), k = a.width / b.width, m = a.width * .11
  const small = { transform: `translate(${a.x - b.x}px, ${a.y - b.y}px) scale(${k})` }, big = { transform: 'none' }
  const { width: pw, height: ph } = $('.pared').getBoundingClientRect()
  const shut = { clipPath: `inset(${a.y - m}px ${pw - a.x - a.width - m}px ${ph - a.y - a.height - m}px ${a.x - m}px)` }, full = { clipPath: 'inset(0px)' }
  const how = { duration: back ? 480 : 720, easing: 'cubic-bezier(.6, 0, .15, 1)', fill: 'both' }, way = (p, q) => (back ? [q, p] : [p, q])
  // The frame turns around the corner of the opening, not of its border.
  const marco = $('.marco'), edge = marco.getBoundingClientRect()
  marco.style.transformOrigin = `${b.x - edge.x}px ${b.y - edge.y}px`
  moves = [marco.animate(way(small, big), how), $('.pared').animate(way(shut, full), how)]
  return Promise.all(moves.map((move) => move.finished)).catch(() => {}) // closed before it arrived
}
const settle = () => { for (const move of moves) move.cancel(); moves = [] }

export async function enter(houses, i, origin) {
  if (room.open) return
  row = houses
  const mine = ++turn
  from = origin
  fill(i)
  room.classList.remove('lista')
  win.classList.remove('open')
  room.showModal()
  opened(leave)
  room.scrollTop = 0
  document.documentElement.classList.add('adentro')
  await travel(false)
  if (mine !== turn) return
  settle()
  win.classList.add('open')
  await wait(350)
  if (mine === turn) room.classList.add('lista')
}
async function leave() {
  if (room.classList.contains('saliendo')) return
  closed(leave)
  turn++
  settle()
  room.classList.add('saliendo')
  room.classList.remove('lista')
  win.classList.remove('open')
  room.scrollTop = 0
  await wait(420)
  await travel(true)
  room.close()
  settle()
  room.classList.remove('saliendo')
  document.documentElement.classList.remove('adentro')
  return left(now)
}
// Close the bars, change the house, open them again.
async function walkOn(origins) {
  const mine = ++turn, i = (now + 1) % row.length
  room.classList.remove('lista')
  win.classList.remove('open')
  await wait(620)
  if (mine !== turn) return
  fill(i)
  from = origins(i)
  room.scrollTop = 0
  await wait(260)
  if (mine !== turn) return
  win.classList.add('open')
  await wait(300)
  if (mine !== turn) return
  room.classList.add('lista')
  $('.siguiente').focus({ preventScroll: true })
}
let left = () => {}
async function copy(b) {
  try { await navigator.clipboard.writeText(b.dataset.copy) } catch { // not allowed here: leave the address selected, ready to copy
    return getSelection().selectAllChildren($('.correo a'))
  }
  const said = b.textContent
  b.textContent = $('.correo [role=status]').textContent = b.dataset.done
  setTimeout(() => { b.textContent = said }, 1800)
}
export function setUpRoom(origins, onLeave, goTo) {
  left = onLeave
  room.addEventListener('cancel', (e) => { e.preventDefault(); leave() })
  room.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b) return
    if (b.classList.contains('cerrar')) leave()
    else if (b.classList.contains('estudio')) openCase()
    else if (b.classList.contains('siguiente')) walkOn(origins)
    else if (b.dataset.copy) copy(b)
    else if (b.dataset.go) leave().then(() => goTo(b.dataset.go))
    else if (b.dataset.step) {
      const inside = b.closest('.paso')
      step(Number(b.dataset.step))
      if (inside) { $('.paso .boton').focus({ preventScroll: true }); if (innerWidth <= 820) room.scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' }) }
    }
    else portal(Boolean(b.dataset.old))
  })
}
