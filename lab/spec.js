const $ = (id) => document.getElementById(id)
const root = document.documentElement
const parts = [...document.querySelectorAll('[data-spec]')]
const LEVELS = ['Atom', 'Molecule', 'Organism']
let selected = document.querySelector('.headline')
let building = false

/* ---------- reading the live page ---------- */
const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number)
const lum = ([r, g, b]) => [r, g, b].map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0)
function ground(el) {
  for (let e = el; e; e = e.parentElement) {
    const c = rgb(getComputedStyle(e).backgroundColor)
    if (c.length === 3 || c[3] === 1) return c
  }
  return [255, 255, 255]
}
function contrast(el) {
  const [a, b] = [lum(rgb(getComputedStyle(el).color)), lum(ground(el))].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
}
// The snippet is the rule the browser is really using, taken from spec.css.
function ruleFor(el) {
  const sheet = [...document.styleSheets].find((s) => s.href?.includes('spec'))
    || [...document.styleSheets].find((s) => [...s.cssRules].some((r) => r.selectorText === '.headline'))
  const found = [...(sheet?.cssRules || [])].filter((r) => {
    if (!r.selectorText || /[:\[>]|\.build/.test(r.selectorText) || !/^\.[\w-]+(\.[\w-]+)?$/.test(r.selectorText)) return false
    return el.matches(r.selectorText)
  })
  return found.map((r) => r.cssText.replace(/\{ /, '{\n  ').replace(/; (?=[\w-]+:)/g, ';\n  ').replace(/; \}/, ';\n}')).join('\n')
}

/* ---------- drawing the Build layer ---------- */
const visible = (el) => !el.closest('[inert]')
function draw() {
  const marks = $('marks')
  marks.replaceChildren()
  if (!building) return
  const at = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height } }
  const add = (cls, r, tag, text) => {
    const d = document.createElement('div')
    d.className = cls
    d.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`
    if (text) { const t = document.createElement(tag); t.textContent = text; d.append(t) }
    marks.append(d)
  }
  // Real distance between neighbours in the hero copy and the card copy.
  document.querySelectorAll('.copy, .front .card-copy').forEach((col) => {
    if (!visible(col)) return
    const kids = [...col.children]
    kids.slice(1).forEach((k, i) => {
      const a = at(kids[i]), b = at(k), y = a.y + a.h, h = b.y - y
      if (h > 6) add('gap', { x: a.x, y, w: Math.min(140, a.w), h }, 'i', `${Math.round(h)}px`)
    })
  })
  for (const el of parts.filter(visible)) {
    const on = el === selected
    const big = el.dataset.level === 'Organism'
    add(`box${on ? ' on' : ''}${big ? ' in' : ''}`, at(el), 'b', on || big ? el.dataset.spec : '')
  }
  const p = $('portrait').getBoundingClientRect()
  $('size').textContent = `${Math.round(p.width)} × ${Math.round(p.height)}`
  inspect()
}
function inspect() {
  const el = selected, cs = getComputedStyle(el), r = el.getBoundingClientRect()
  $('d-name').textContent = el.dataset.spec
  $('d-level').replaceChildren(...LEVELS.flatMap((l, i) => {
    const n = document.createElement(l === el.dataset.level ? 'b' : 'span')
    n.textContent = l
    return i ? [' → ', n] : [n]
  }))
  const facts = [['Size', `${Math.round(r.width)} × ${Math.round(r.height)} px`]]
  if (el.dataset.level === 'Atom') {
    const c = contrast(el), px = parseFloat(cs.fontSize)
    const large = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700)
    const grade = c >= (large ? 4.5 : 7) ? 'passes AAA' : c >= (large ? 3 : 4.5) ? 'passes AA' : 'fails AA'
    facts.push(['Type', `${cs.fontFamily.split(',')[0].replace(/["']/g, '')} ${cs.fontWeight}, ${Math.round(px)} px`], ['Contrast', `${(Math.floor(c * 10) / 10).toFixed(1)}:1, ${grade}`])
  } else facts.push(['Corner', cs.borderTopLeftRadius], ['Made of', `${el.querySelectorAll('[data-spec]').length || el.children.length} parts`])
  $('d-facts').replaceChildren(...facts.flatMap(([k, v]) => {
    const t = document.createElement('dt'), d = document.createElement('dd')
    t.textContent = k; d.textContent = v
    return [t, d]
  }))
  $('d-code').textContent = ruleFor(el)
}

/* ---------- controls ---------- */
function setMode(mode) {
  building = mode === 'build'
  document.body.classList.toggle('build', building)
  document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)))
  $('dock').hidden = !building
  parts.forEach((el) => { if (!el.matches('a, button')) building ? el.setAttribute('tabindex', '0') : el.removeAttribute('tabindex') })
  draw()
}
document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); setMode(b.dataset.mode) }))

// In Build, a click inspects a component instead of using it.
function pick(e) {
  if (!building || e.target.closest('[data-mode], [data-face], #grip, #split')) return
  const el = e.target.closest('[data-spec]')
  if (!el) return
  if (e.type === 'keydown' && (!['Enter', ' '].includes(e.key) || e.target !== el)) return
  e.preventDefault()
  selected = el
  draw()
}
document.querySelector('main').addEventListener('click', pick)
document.querySelector('main').addEventListener('keydown', pick)

function face(side) {
  const back = side === 'back'
  $('flip').classList.toggle('turned', back)
  document.querySelector('.front').inert = back
  document.querySelector('.back').inert = !back
  selected = document.querySelector(back ? '.back' : '.front')
  document.querySelector(`.${side} [data-face]`).focus({ preventScroll: true })
  draw()
}
document.querySelectorAll('[data-face]').forEach((b) => b.addEventListener('click', () => face(b.dataset.face)))
$('flip').addEventListener('transitionend', (e) => { if (e.propertyName === 'transform') draw() })

$('split').addEventListener('input', (e) => $('compare').style.setProperty('--split', `${e.target.value}%`))

let width = 100
function setWidth(v) {
  width = Math.max(55, Math.min(100, v))
  $('portrait').style.width = `${width}%`
  $('grip').setAttribute('aria-valuenow', Math.round(width))
  draw()
}
$('grip').addEventListener('pointerdown', (e) => {
  const box = $('portrait').getBoundingClientRect(), x0 = e.clientX, full = box.width / (width / 100), from = width
  const centred = getComputedStyle($('portrait')).justifySelf === 'center' ? 2 : 1
  $('grip').setPointerCapture(e.pointerId)
  const move = (m) => setWidth(from + ((x0 - m.clientX) * centred / full) * 100)
  $('grip').addEventListener('pointermove', move)
  $('grip').addEventListener('lostpointercapture', () => $('grip').removeEventListener('pointermove', move), { once: true })
})
$('grip').addEventListener('keydown', (e) => {
  const d = { ArrowLeft: 3, ArrowUp: 3, ArrowRight: -3, ArrowDown: -3 }[e.key]
  if (d) { e.preventDefault(); setWidth(width + d) }
})

document.querySelectorAll('[name=accent]').forEach((r) => r.addEventListener('change', () => {
  root.style.setProperty('--accent', `var(--${r.value})`)
  root.style.setProperty('--on-accent', r.value === 'teal' ? 'var(--ink)' : '#fff')
  draw()
}))
$('t-radius').addEventListener('input', (e) => { root.style.setProperty('--radius', `${e.target.value}px`); $('o-radius').textContent = `${e.target.value}px`; draw() })
$('t-space').addEventListener('input', (e) => { root.style.setProperty('--space', e.target.value / 100); $('o-space').textContent = `${e.target.value}%`; draw() })

const resized = new ResizeObserver(draw)
resized.observe(document.querySelector('main'))
document.fonts.ready.then(draw)
