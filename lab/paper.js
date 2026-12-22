// Ten paper pieces spell FARID, then rebuild themselves into a service window as you scroll.
const INK = '#141414', RED = '#c52929', TEAL = '#3aa89c', WHITE = '#ffffff'

// Each target is [x, y, width, height, rotation, layer] in the units of its own stage.
const PIECES = [
  { shape: 'rect', color: INK, wide: [0, 0, 8, 34, 0, 1], tall: [2, 0, 11, 44, 0, 1], scene: [2, 70, 96, 10, 0, 6] },
  { shape: 'rect', color: INK, wide: [6.5, 0, 13.5, 8.6, .6, 2], tall: [11, 0, 18, 11, .6, 2], scene: [3, 5, 94, 12, -.5, 5] },
  { shape: 'rect', color: INK, wide: [6.5, 13, 9.5, 8, -.8, 2], tall: [11, 17, 13, 10, -.8, 2], scene: [19, 60, 62, 4.5, 0, 5] },
  { shape: 'arch', color: RED, wide: [22, 3, 28, 31, 0, 1], tall: [36, 0, 44, 44, 0, 1], scene: [21, 20, 58, 41, 0, 1] },
  { shape: 'rect', color: TEAL, wide: [52.5, 0, 8, 34, 0, 1], tall: [2, 50, 10, 40, 0, 1], scene: [6, 16, 11, 55, .6, 3] },
  { shape: 'half', color: TEAL, wide: [59, 0, 12.5, 18.5, 0, 2], tall: [10.5, 50, 16, 22, 0, 2], scene: [69, 17, 15, 26, -90, 4] },
  { shape: 'leg', color: TEAL, wide: [58.5, 16.5, 14.5, 17.5, 0, 3], tall: [10, 69.5, 18, 20.5, 0, 3], scene: [64, 33, 9, 11, 58, 3] },
  { shape: 'rect', color: INK, wide: [75, 11, 8, 23, 0, 1], tall: [36, 63, 10, 27, 0, 1], scene: [83, 16, 11, 55, -.6, 3] },
  { shape: 'disc', color: WHITE, wide: [74.4, 0, 9.2, 9.2, 0, 2], tall: [35.2, 50, 11.6, 11.6, 0, 2], scene: [34, 28, 14, 14, 0, 3] },
  { shape: 'half', color: RED, wide: [85.5, 0, 21, 34, 0, 1], tall: [54, 50, 26, 40, 0, 1], scene: [32.5, 38, 17, 30, -90, 2], late: INK },
]
const STAGE = { wide: [106.5, 34, 6], tall: [82, 90, 7], scene: [100, 82, 0] } // width, height, headroom for the portrait

/* ---------- hand-cut outlines: straight scissor cuts, slightly off true ---------- */
let seed = 7
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2
const arc = (cx, cy, rx, ry, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => {
  const a = (a0 + ((a1 - a0) * i) / n) * Math.PI / 180
  return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]
})
const OUTLINES = {
  rect: () => [[0, 0], [52, 0], [100, 0], [100, 48], [100, 100], [45, 100], [0, 100], [0, 55]],
  arch: () => [...arc(50, 48, 50, 48, 180, 360, 13), [100, 100], [48, 100], [0, 100]],
  half: () => [[0, 0], ...arc(8, 50, 92, 50, -90, 90, 13), [0, 100]],
  disc: () => arc(50, 50, 50, 50, 0, 340, 15),
  leg: () => [[0, 0], [58, 0], [100, 100], [44, 100]],
}
const outline = (shape) => OUTLINES[shape]().map(([x, y]) => `${(x + rand() * 1.1).toFixed(1)},${(y + rand() * 1.1).toFixed(1)}`).join(' ')

const layer = document.getElementById('pieces')
const NS = 'http://www.w3.org/2000/svg'
for (const p of PIECES) {
  p.el = document.createElementNS(NS, 'svg')
  p.el.setAttribute('viewBox', '0 0 100 100')
  p.el.setAttribute('preserveAspectRatio', 'none')
  p.el.setAttribute('class', 'piece')
  p.poly = document.createElementNS(NS, 'polygon')
  p.poly.setAttribute('points', outline(p.shape))
  p.poly.setAttribute('fill', p.color)
  p.el.append(p.poly)
  layer.append(p.el)
}

/* ---------- layout ---------- */
const word = document.getElementById('word'), scene = document.getElementById('scene')
const face = document.getElementById('face'), sign = document.getElementById('sign'), hello = document.querySelector('.hello')
const still = matchMedia('(prefers-reduced-motion: reduce)')
let start = 0, end = 1

function measure() {
  const key = innerWidth <= 820 ? 'tall' : 'wide'
  const [w, h, head] = STAGE[key]
  const room = word.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(word.parentElement).paddingLeft)
  const intro = document.querySelector('.intro').offsetHeight
  const unit = key === 'wide' ? Math.min(room / w, Math.max(8, (innerHeight - intro - 170) / (h + head))) : Math.min(room / w, 5.6)
  word.style.width = `${w * unit}px`
  word.style.height = `${(h + head) * unit}px`
  const arch = PIECES[3][key]
  // The photo sits in the arch: same width, its bottom edge on the arch's bottom edge.
  const photoH = (arch[2] * unit / 900) * 1180 * 1.02
  Object.assign(face.style, { height: `${photoH}px`, width: 'auto', left: `${(arch[0] + arch[2] / 2) * unit}px`, translate: '-50%', top: `${(arch[1] + arch[3] + head) * unit - photoH}px`, clipPath: 'inset(0 1% 0 1%)' })
  Object.assign(hello.style, key === 'wide' ? { left: `${54 * unit}px`, top: `${-1 * unit}px` } : { left: `${2 * unit}px`, top: `${-3 * unit}px` })

  const wr = word.getBoundingClientRect(), sr = scene.getBoundingClientRect()
  const place = ([x, y, pw, ph, r, z], ox, oy, u) => ({ x: ox + x * u, y: oy + y * u, w: pw * u, h: ph * u, r, z })
  for (const p of PIECES) {
    p.a = place(p[key], wr.left + scrollX, wr.top + scrollY + head * unit, unit)
    p.b = place(p.scene, sr.left + scrollX, sr.top + scrollY, sr.width / STAGE.scene[0])
  }
  // Finish when the scene is centred on screen.
  start = innerHeight * 0.14
  end = Math.min(document.documentElement.scrollHeight - innerHeight, sr.top + scrollY + sr.height / 2 - innerHeight / 2)
  if (end <= start) end = start + 1
  render()
}

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const mix = (a, b, t) => a + (b - a) * t
function render() {
  let p = Math.max(0, Math.min(1, (scrollY - start) / (end - start)))
  if (still.matches) p = p > 0.4 ? 1 : 0
  PIECES.forEach((q, i) => {
    const t = ease(Math.max(0, Math.min(1, (p - i * 0.025) / 0.74)))
    const { a, b } = q
    const swing = Math.sin(t * Math.PI) * (i % 2 ? 1 : -1)
    const w = mix(a.w, b.w, t), h = mix(a.h, b.h, t)
    const cx = mix(a.x + a.w / 2, b.x + b.w / 2, t) + swing * innerWidth * 0.05
    const cy = mix(a.y + a.h / 2, b.y + b.h / 2, t)
    q.el.style.width = `${w}px`
    q.el.style.height = `${h}px`
    q.el.style.transform = `translate(${cx - w / 2}px, ${cy - h / 2}px) rotate(${mix(a.r, b.r, t) + swing * 38}deg)`
    q.el.style.zIndex = t < 0.5 ? a.z : b.z
    if (q.late) q.poly.setAttribute('fill', t > 0.5 ? q.late : q.color)
  })
  sign.style.opacity = Math.max(0, (p - 0.9) * 10)
}

let queued = false
addEventListener('scroll', () => {
  if (queued) return
  queued = true
  requestAnimationFrame(() => { queued = false; render() })
}, { passive: true })
const resized = new ResizeObserver(measure)
resized.observe(document.body)
still.addEventListener('change', render)
document.fonts.ready.then(measure)
face.decode().then(measure, measure)
