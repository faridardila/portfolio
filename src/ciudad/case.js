// The case study of Ventanilla Social. The page is the house seen from its roof down: each part is a floor, and the last one meets the street.
import { govNew, govOld } from './gov.js'
import { closed, opened } from './back.js'
import { CASE } from './case-texts.js'
import { TEXTS } from './texts.js'

const still = matchMedia('(prefers-reduced-motion: reduce)')
const page = document.createElement('dialog'), sheet = document.createElement('dialog')
page.id = 'caso'
sheet.id = 'lamina'
document.body.append(page, sheet)
const $ = (s) => page.querySelector(s)
const words = () => { const lang = document.documentElement.lang; return { lang, t: CASE[lang], room: TEXTS[lang].room } }

/* ---------- the parts of each floor ---------- */
const MOOD = [.62, .9, .58, .48, .8] // how Marleny feels at each step, from 0 to 1
// The mood drawn as a mountain range: across on a wide screen, downwards on a phone.
const ridge = (down) => {
  const pts = MOOD.map((m, i) => [(i + .5) * 200, 100 - m * 100]), p = (x, y) => (down ? `${100 - y} ${x}` : `${x} ${y}`)
  let d = `M${p(0, 100)}L${p(0, pts[0][1])}L${p(...pts[0])}`
  for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], m = (a[0] + b[0]) / 2; d += `C${p(m, a[1])} ${p(m, b[1])} ${p(...b)}` }
  return `<svg class="${down ? 'baja' : 'cruza'}" viewBox="0 0 ${down ? '100 1000' : '1000 100'}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L${p(1000, pts[4][1])}L${p(1000, 100)}Z"/></svg>`
}
const OLD = ['Carrusel', 'Aviso y cifras', '¿Qué es la Ventanilla Social?', '¿Qué puede hacer en el RSH?', '¿Qué es el RUI?', 'Lineamientos normativos del RUI', 'Banda de programas sociales', '¿Qué beneficios trae el RSH?', 'Preguntas frecuentes', 'Oficinas del Sisbén', '¿Listo para consultar?']
const NEW = ['El RUI en una frase', 'Consultar mi clasificación', 'Ayuda y oficinas']
const RATIOS = [[2.2, 14.8], [3.7, 8.5], [3, 4.8]]
const SHEETS = ['wireframes', 'colour', 'type', 'buttons', 'grid']
const tower = (name, floors, label) => `<figure class="torre ${name}"><div class="tejas"></div><ol lang="es">${floors.map((f) => `<li>${f}</li>`).join('')}</ol><figcaption>${label}</figcaption></figure>`
const zoom = (file, name, inner, kind = '') => `<button type="button" class="${kind}" data-sheet="${file}" data-name="${name}">${inner}</button>`

function portal(old) {
  const { lang, room } = words(), n = (v) => v.toLocaleString(lang, { minimumFractionDigits: 1 })
  $('.pantalla').innerHTML = `<div class="gov${old ? ' old' : ''}" role="img" aria-label="${old ? room.old : room.now}">${old ? govOld : govNew}</div>`
  for (const b of page.querySelectorAll('.cambio button')) b.setAttribute('aria-pressed', Boolean(b.dataset.old) === old)
  page.querySelectorAll('.medidas dd').forEach((el, i) => { el.textContent = `${n(RATIOS[i][old ? 0 : 1])}:1`; el.classList.toggle('bajo', old) })
}

/* ---------- the lookup, with made-up data ---------- */
const GROUPS = [['A3', 0, 260000], ['B5', 260001, 460000], ['C9', 460001, 1300000], ['D16', 1300000]]
const groupOf = (n) => ({ 53467788: 1, 324324: 3 })[n] ?? Math.min(3, Math.floor(n.at(-1) / 2.5))
function form(value = '', wrong = false) {
  const { t: { lookup: t } } = words()
  $('.consulta').innerHTML = `<form novalidate><h3>${t.head}</h3>
    <label for="tipo">${t.type}</label><select id="tipo" lang="es"><option>Cédula de ciudadanía</option><option>Cédula de extranjería</option><option>Tarjeta de identidad</option></select>
    <label for="numero">${t.number}</label><input id="numero" inputmode="numeric" autocomplete="off" aria-describedby="pista" aria-invalid="${wrong}">
    <p id="pista" class="${wrong ? 'mal' : ''}"${wrong ? ' role="alert"' : ''}>${wrong ? t.error : t.help}</p>
    <button class="enviar">${t.go}</button>
    <p class="ejemplos">${t.try}: <button type="button" data-try="53467788">B5</button><button type="button" data-try="324324">D16</button><button type="button" data-try="64FF">${t.wrong}</button></p></form>`
  $('#numero').value = value
}
function look(value) {
  const n = value.trim()
  if (!/^\d{5,10}$/.test(n)) { form(value, true); return $('#numero').focus() }
  const { lang, t: { lookup: t } } = words(), i = groupOf(n), [code, low, high] = GROUPS[i], money = (v) => `$${v.toLocaleString(lang)} COP`
  $('.consulta').innerHTML = `<div class="resultado" tabindex="-1"><h3>${t.result}</h3><p class="codigo g${i}">${code}</p><p class="grupo">${t.groups[i]}</p>
    <p>${t.income}:<br><b>${!low ? `${t.upto} ${money(high)}` : high ? `${money(low)} – ${money(high)}` : `${t.over} ${money(low)}`}</b></p>
    <p class="falso">${t.fake}</p><button type="button" class="enviar" data-again>${t.again}</button></div>`
  $('.resultado').focus({ preventScroll: true })
}

function build() {
  const { t, room } = words()
  page.setAttribute('aria-label', t.title)
  page.innerHTML = `<button class="boton salir" type="button">${room.close}</button>
  <header class="piso rojo"><div class="tejas"></div><div class="ancho">
    <h1>${t.title}</h1><p class="entrada">${t.lead}</p>
    <dl class="datos">${t.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></header>
  <section class="piso blanco"><div class="ancho dos">
    <div><h2>${t.problem.title}</h2><p>${t.problem.body}</p><p class="cifra"><b>${t.problem.big}</b> ${t.problem.label}</p></div>
    ${zoom('google', t.problem.title, `<img src="ciudad/caso/google.webp" width="553" height="975" loading="lazy" alt="${t.problem.alt}"><span>${t.enlarge}</span>`, 'marco-azul')}</div></section>
  <section class="piso cielo"><div class="ancho"><h2>${t.journey.title}</h2><p>${t.journey.body}</p></div>
    <div class="montes">${ridge()}${ridge(true)}<ol>${t.journey.steps.map(([step, mood], i) => `<li style="--m:${MOOD[i]}"${MOOD[i] < .6 ? ' class="valle"' : ''}><h3>${step}</h3><p>${mood}</p></li>`).join('')}</ol></div></section>
  <section class="piso azul"><div class="ancho dos">
    <div><h2>${t.contrast.title}</h2><p>${t.contrast.body}</p>
      <dl class="medidas">${t.contrast.rows.map((r) => `<div><dt>${r}</dt><dd></dd></div>`).join('')}</dl></div>
    <div><div class="pantalla"></div><div class="cambio"><button type="button" data-old="1">${room.before}</button><button type="button">${room.after}</button></div></div></div></section>
  <section class="piso blanco mapa"><div class="ancho dos">
    <div><h2>${t.map.title}</h2><p>${t.map.body}</p><p class="acciones">${['before', 'after'].map((k, i) => zoom(`map-${k}`, t.map.see[i], t.map.see[i], 'enlace')).join('')}</p></div>
    <div class="torres-caso">${tower('alta', OLD, t.map.before)}${tower('baja', NEW, t.map.after)}</div></div></section>
  <section class="piso verde"><div class="ancho dos">
    <div><h2>${t.lookup.title}</h2><p>${t.lookup.body}</p></div>
    <div class="ventanilla"><div class="gov-bar">GOV.CO</div><div class="consulta"></div></div></div></section>
  <section class="piso blanco"><div class="ancho"><h2>${t.sheets.title}</h2><p>${t.sheets.body}</p>
    <ul class="laminas">${SHEETS.map((f, i) => `<li>${zoom(f, t.sheets.names[i], `<img src="ciudad/caso/${f}.webp" loading="lazy" alt=""><span>${t.sheets.names[i]}</span>`)}</li>`).join('')}</ul></div></section>
  <section class="piso hondo"><div class="ancho"><h2>${t.end.title}</h2>
    <div class="cierre">${t.end.columns.map(([name, items]) => `<div><h3>${name}</h3><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    <button class="boton salir" type="button">${t.back}</button></div></section>
  <div class="calzada"></div>`
  portal(true)
  form()
}

/* ---------- opening and closing ---------- */
const how = { duration: 460, easing: 'cubic-bezier(.3, 0, .1, 1)' }, away = [{ transform: 'none' }, { transform: 'translateY(100%)' }]
export function openCase() {
  if (page.open) return
  build()
  page.showModal()
  page.scrollTop = 0
  opened(leave)
  if (!still.matches) page.animate([...away].reverse(), how)
}
async function leave() {
  closed(leave)
  if (!still.matches) await page.animate(away, { ...how, duration: 320, fill: 'forwards' }).finished
  page.close()
  for (const a of page.getAnimations()) a.cancel()
}
function enlarge({ sheet: file, name }) {
  sheet.setAttribute('aria-label', name)
  sheet.innerHTML = `<button class="boton salir" type="button">${words().room.close}</button><div tabindex="0"><img class="${file}" src="ciudad/caso/${file}.webp" alt="${name}"></div>`
  sheet.showModal()
  opened(putAway)
}
const putAway = () => { closed(putAway); sheet.close() }
for (const [dialog, close] of [[page, leave], [sheet, putAway]]) {
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); close() })
  dialog.addEventListener('close', () => closed(close)) // the browser can also close it by itself
}
sheet.addEventListener('click', (e) => { if (e.target.closest('.salir')) putAway() })
page.addEventListener('submit', (e) => { e.preventDefault(); look($('#numero').value) })
page.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) return
  if (b.classList.contains('salir')) leave()
  else if (b.dataset.sheet) enlarge(b.dataset)
  else if (b.dataset.try) look(b.dataset.try)
  else if ('again' in b.dataset) { form(); $('#numero').focus() }
  else if (b.closest('.cambio')) portal(Boolean(b.dataset.old))
})
