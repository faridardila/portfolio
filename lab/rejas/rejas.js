// A paper street in Bogotá: each house keeps a project behind its own window bars.
import { DESIGNS, PIECES, path } from './bars.js'
import { HOUSES, followSun, hang, houseHTML, reseed, rnd, toggle } from './houses.js'

/* ---------- eastern hills, with the white church on top ---------- */
document.getElementById('hills').innerHTML = `
  <path fill="#7cc4a4" d="M0 190C120 150 200 60 330 92S520 40 640 74 830 6 960 52s190 26 270 84 140 40 210 60V420H0z"/>
  <path fill="#fbfaf6" d="M909 66V30h7V18l5-9 5 9v12l14-7 14 7v36z"/>
  <path fill="#3aa89c" d="M0 262C150 206 260 150 400 178s230-64 370-34 200 78 330 40 220 40 340 28V420H0z"/>
  <path fill="#17564f" d="M0 330c160-50 300-60 460-28s260-56 420-26 330-20 560 40V420H0z"/>`

const small = matchMedia('(max-width: 820px)')
const frameHills = () => {
  const hills = document.getElementById('hills')
  hills.setAttribute('viewBox', small.matches ? '740 0 270 420' : '0 0 1440 420')
  hills.setAttribute('preserveAspectRatio', small.matches ? 'xMidYMin slice' : 'none')
}
small.addEventListener('change', frameHills)
frameHills()

/* ---------- houses ---------- */
const street = document.getElementById('street')
street.innerHTML = HOUSES.map(houseHTML).join('')
const windows = [...document.querySelectorAll('.window')]

/* ---------- the kit: light up one piece in every window ---------- */
let lit = null
function light() {
  for (const p of document.querySelectorAll('.leaf path')) {
    p.classList.toggle('lit', lit === p.dataset.piece)
    p.classList.toggle('dim', Boolean(lit) && lit !== p.dataset.piece)
  }
  for (const b of document.querySelectorAll('#kit button')) b.setAttribute('aria-pressed', b.dataset.piece === lit)
}
const kit = document.getElementById('kit')
kit.innerHTML = Object.entries(PIECES).map(([k, p]) => `<button data-piece="${k}" aria-pressed="false"><svg viewBox="0 0 42 40" aria-hidden="true">${p.sample.map((s) => `<path data-piece="${s.piece}" d="${path(s)}"/>`).join('')}</svg>${p.name}</button>`).join('')
kit.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) return
  lit = lit === b.dataset.piece ? null : b.dataset.piece
  light()
})

street.addEventListener('click', (e) => { const win = e.target.closest('.window'); if (win) toggle(win) })

// New bars never repeat the design a window already has.
const current = HOUSES.map((h) => h.design)
document.getElementById('forge').addEventListener('click', () => {
  const kinds = Object.keys(DESIGNS), shift = 1 + Math.floor(rnd() * (kinds.length - 1))
  windows.forEach((win, i) => {
    current[i] = kinds[(kinds.indexOf(current[i]) + shift) % kinds.length]
    toggle(win, false)
    hang(win, current[i], undefined, true)
  })
  light()
})
windows.forEach((win, i) => hang(win, current[i], 0))
light()
reseed(1 + Date.now() % 2147483000)
followSun(windows)

