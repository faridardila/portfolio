// Turns letter skeletons and petals into individual stitches.
// A stitch is [ax, ay, bx, by, width, r, g, b]. Units are arbitrary: the page scales the whole pattern.

import { PEN } from './handwriting.js'

let seed = 11
const rnd = () => ((seed = (seed * 48271) % 2147483647) / 2147483647)
const jit = (n) => (rnd() - 0.5) * 2 * n
export const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const shade = (c, n = 0.05) => { const k = 1 + jit(n); return c.map((v) => Math.min(1, v * k)) }

const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path')
function sample(d, step) {
  probe.setAttribute('d', d)
  const len = probe.getTotalLength(), n = Math.max(2, Math.round(len / step)), out = []
  for (let i = 0; i <= n; i++) {
    const s = (i / n) * len, p = probe.getPointAtLength(s)
    const a = probe.getPointAtLength(Math.max(0, s - 1)), b = probe.getPointAtLength(Math.min(len, s + 1))
    const h = Math.hypot(b.x - a.x, b.y - a.y) || 1
    out.push({ x: p.x, y: p.y, tx: (b.x - a.x) / h, ty: (b.y - a.y) / h, s, len })
  }
  return out
}

/* ---------- satin handwriting ---------- */
// Joins the letters into pen strokes: a stroke that starts where the last one ended is the same line.
function penStrokes(word) {
  const strokes = []
  let x = 0
  for (const ch of word) {
    const [advance, ...parts] = PEN[ch]
    for (const part of parts) {
      const pts = part.map(([px, py]) => [px + x, py]), prev = strokes.at(-1), end = prev?.at(-1)
      if (end && Math.hypot(end[0] - pts[0][0], end[1] - pts[0][1]) < 60) prev.push(...pts.slice(1))
      else strokes.push(pts)
    }
    x += advance
  }
  return strokes
}
// A smooth curve through every point of the stroke.
const curve = (p) => p.slice(1).reduce((d, b, i) => {
  const z = p[i - 1] || p[i], a = p[i], c = p[i + 2] || b, t = 0.17
  return `${d} C${a[0] + (b[0] - z[0]) * t},${a[1] + (b[1] - z[1]) * t} ${b[0] - (c[0] - a[0]) * t},${b[1] - (c[1] - a[1]) * t} ${b[0]},${b[1]}`
}, `M${p[0]}`)

// Fits the word in a box and sews it like a pen writes: thick going down, thin going up.
export function lettering(word, color, box, maxScale) {
  const raw = penStrokes(word), xs = raw.flat().map((p) => p[0]), lo = Math.min(...xs), hi = Math.max(...xs)
  const k = Math.min(maxScale, box / (hi - lo)), size = Math.sqrt(k / 0.36)
  const thin = 6.6 * size, thick = 17.5 * size, thread = 3.1 * Math.max(0.86, size)
  const base = rgb(color), stitches = [], outline = [], starts = []
  for (const s of raw) {
    const pts = sample(curve(s.map(([x, y]) => [(x - (lo + hi) / 2) * k, y * k])), thread * 0.6)
    const press = pts.map((p) => { const t = Math.min(1, Math.max(0, (p.ty + 0.15) / 0.95)); return thin + (thick - thin) * t * t * (3 - 2 * t) })
    const left = [], right = []
    starts.push(stitches.length)
    pts.forEach((p, i) => {
      // The pen changes pressure gradually, so average it over a short stretch.
      let sum = 0, n = 0
      for (let j = Math.max(0, i - 7); j <= Math.min(pts.length - 1, i + 7); j++) { sum += press[j]; n++ }
      const end = Math.min(p.s, p.len - p.s), full = sum / n / 2
      const half = full * Math.min(1, 0.45 + (end / (full * 1.6)) * 0.55)
      const nx = -p.ty + p.tx * 0.22, ny = p.tx + p.ty * 0.22, m = Math.hypot(nx, ny)
      const ux = nx / m, uy = ny / m, a = half + jit(0.4), b = half + jit(0.4)
      const ends = [[p.x - ux * a, p.y - uy * a], [p.x + ux * b, p.y + uy * b]]
      if (i % 2) ends.reverse()
      stitches.push([...ends[0], ...ends[1], thread + jit(0.25), ...shade(base)])
      if (i % 4 === 0) { left.push([p.x - ux * half, p.y - uy * half]); right.push([p.x + ux * half, p.y + uy * half]) }
    })
    outline.push(left, right)
  }
  return { stitches, outline, starts }
}

/* ---------- botanical stitches ---------- */
const at = (o, dir, u, v) => [o[0] + dir[0] * u - dir[1] * v, o[1] + dir[1] * u + dir[0] * v]
const unit = (deg) => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)]

// Long-and-short stitch: staggered rows that follow the petal, blending colours from tip to base.
function petal(out, lines, o, deg, L, W, colors, { ruffle = 0, bend = 0, peak = 0.58, rows = 5 } = {}) {
  const dir = unit(deg)
  const wide = (t, s) => W * Math.pow(Math.sin(Math.PI * Math.pow(t, Math.log(0.5) / Math.log(peak))), 0.72) * (1 + ruffle * Math.sin(t * 21 + s * 5) * t)
  const P = (t, s) => at(o, dir, t * L, s * wide(t, s) + bend * t * t * L)
  const edge = (s) => Array.from({ length: 30 }, (_, i) => P(0.02 + (i / 29) * 0.97, s))
  lines.push(edge(-1), edge(1))
  for (let r = rows - 1; r >= 0; r--) {
    const t0 = r / rows, n = Math.round((W * 2) / 2.5)
    for (let i = 0; i <= n; i++) {
      const s = (i / n) * 2 - 1
      const lag = (i % 2 ? 0.1 : 0) + rnd() * 0.1
      const a = Math.max(0.015, t0 - lag), b = Math.min(0.985 - rnd() * 0.012, t0 + 1.25 / rows - lag + 0.05)
      // Fewer threads where the petal narrows, or they pile up at the tip.
      if (rnd() > (wide((a + b) / 2, s) / W) * 1.9) continue
      const [ax, ay] = P(a, s * 0.97), [bx, by] = P(b, s * 0.97)
      const t = Math.min(0.999, Math.max(0, (a + b) / 2 + jit(0.07))) * (colors.length - 1), k = Math.floor(t)
      out.push([bx, by, ax, ay, 3.3 + jit(0.4), ...shade(mix(colors[k], colors[k + 1], t - k), 0.07)])
    }
  }
}
// Fishbone stitch: slanted stitches from each edge that meet on the midrib.
function leaf(out, lines, o, deg, L, W, light, dark, bend = 0) {
  const dir = unit(deg), wide = (t) => W * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.8)
  const mid = (t) => at(o, dir, t * L, bend * L * Math.sin(Math.PI * t))
  lines.push(...[-1, 1].map((s) => Array.from({ length: 24 }, (_, i) => at(o, dir, (i / 23) * L, bend * L * Math.sin((Math.PI * i) / 23) + s * wide(i / 23)))))
  const n = Math.round(L / 2.9)
  for (let i = n; i >= 1; i--) for (const s of [-1, 1]) {
    const t = i / n, back = Math.max(0, t - (W / L) * 0.85)
    const e = at(o, dir, t * L, bend * L * Math.sin(Math.PI * t) + s * wide(t)), m = mid(back)
    out.push([e[0] + jit(0.6), e[1] + jit(0.6), m[0] - s * dir[1] * -1, m[1] + s * -dir[0], 3.5 + jit(0.3), ...shade(s < 0 ? light : dark, 0.08)])
  }
}
// Stem stitch: overlapping slanted stitches that read as a rope.
function rope(out, lines, d, color, w = 4.4, step = 6) {
  const pts = sample(d, step)
  lines.push(pts.map((p) => [p.x, p.y]))
  for (let i = 0; i < pts.length - 2; i++) {
    const p = pts[i], q = pts[i + 2]
    out.push([p.x - p.ty * 1.5, p.y + p.tx * 1.5, q.x + q.ty * 1.5, q.y - q.tx * 1.5, w, ...shade(color, 0.08)])
  }
}
// French knot: a coil of tiny stitches.
function knot(out, x, y, r, color) {
  for (let i = 0; i < 9; i++) {
    const a = i * 0.95 + rnd(), k = i < 6 ? r : r * 0.35
    const p = [x + Math.cos(a) * k, y + Math.sin(a) * k], q = [x + Math.cos(a + 1.5) * k, y + Math.sin(a + 1.5) * k]
    out.push([...p, ...q, r * 0.95, ...shade(color, 0.1)])
  }
}

export function sprig(portrait) {
  const out = [], lines = []
  const green = rgb('#4f8a4c'), deep = rgb('#2c5f3d'), moss = rgb('#86a944')
  const pale = rgb('#f3cfe6'), pink = rgb('#dd86c0'), mauve = rgb('#b84f9f'), wine = rgb('#8a1f6d'), gold = rgb('#f4b41f'), cream = rgb('#fff1cf')
  const F = portrait ? { x: 20, y: -380, k: 1.3 } : { x: 585, y: -132, k: 1.06 }
  const stem = portrait
    ? 'M-280,262 C-90,350 290,320 318,100 C340,-90 270,-210 90,-310'
    : 'M-610,120 C-460,262 -120,176 130,222 C400,268 600,170 590,-40'
  rope(out, lines, stem, deep, 5.2)
  // Everything that grows is placed by how far along the stem it starts: [fraction, angle, length, width, bend].
  const spine = sample(stem, 4), on = (f) => { const p = spine[Math.round(f * (spine.length - 1))]; return [p.x, p.y] }
  const leaves = portrait
    ? [[0.03, 215, 104, 25, -0.1], [0.15, 62, 108, 26, 0.12], [0.3, -128, 84, 22, -0.1], [0.42, 72, 104, 25, -0.1], [0.74, -52, 84, 21, 0.1], [0.88, 176, 96, 24, 0.1]]
    : [[0.05, 218, 124, 29, -0.12], [0.15, 84, 128, 29, 0.14], [0.25, -34, 112, 25, 0.12], [0.37, 62, 138, 30, -0.12], [0.55, -28, 120, 26, 0.12], [0.66, 66, 122, 27, -0.1], [0.8, 14, 128, 28, 0.12], [0.92, 208, 108, 26, 0.1]]
  for (const [f, deg, len, w, bend] of leaves) {
    const p = on(f), d = unit(deg), foot = [p[0] + d[0] * 16, p[1] + d[1] * 16]
    rope(out, lines, `M${p} L${foot}`, deep, 4.4)
    leaf(out, lines, foot, deg, len, w, moss, green, bend)
  }
  // Cattleya orchid: three sepals, two ruffled petals, then the lip on top.
  const o = [F.x, F.y], k = F.k
  for (const deg of [-92, 38, 143]) petal(out, lines, o, deg, 150 * k, 27 * k, [mauve, pink, pale], { peak: 0.55 })
  petal(out, lines, o, -26, 158 * k, 66 * k, [wine, mauve, pink, pale, pale], { ruffle: 0.07, peak: 0.6 })
  petal(out, lines, o, 206, 158 * k, 66 * k, [wine, mauve, pink, pale, pale], { ruffle: 0.07, peak: 0.6 })
  petal(out, lines, [o[0], o[1] - 14 * k], 90, 142 * k, 56 * k, [gold, gold, wine, mauve, pink], { ruffle: 0.12, peak: 0.68, rows: 6 })
  petal(out, lines, [o[0], o[1] - 22 * k], 90, 62 * k, 19 * k, [cream, gold, wine], { rows: 3 })
  for (const [x, y] of [[-9, 24], [8, 27], [0, 38], [-14, 42], [14, 44]]) knot(out, o[0] + x * k, o[1] + y * k, 3.4, gold)
  // Buds, and berries on fine stalks.
  const buds = portrait ? [[0, 292], [0.63, -62]] : [[0, 292], [0.42, -66], [0.72, -52]]
  for (const [f, deg] of buds) {
    const p = on(f), d = unit(deg), top = at(p, d, 30, 0)
    rope(out, lines, `M${p} L${top}`, deep, 3.8)
    petal(out, lines, at(p, d, 26, 0), deg, 50, 15, [mauve, pink, pale], { rows: 3 })
  }
  for (const [f, deg] of portrait ? [[0.22, 78], [0.5, 40]] : [[0.1, -58], [0.2, 110], [0.46, 100]]) {
    const p = on(f)
    for (const [turn, len] of [[-26, 40], [0, 54], [26, 40]]) {
      const tip = at(p, unit(deg + turn), len, 0)
      rope(out, lines, `M${p} L${tip}`, green, 2.6, 5)
      knot(out, ...tip, 4.6, gold)
    }
  }
  return { stitches: out, outline: lines }
}

// The back of the work: threads that travel between shapes, and tails with knots.
export function wrongSide(stitches, starts) {
  const out = []
  const marks = starts || stitches.map((_, i) => i).filter((i) => i && Math.hypot(stitches[i][0] - stitches[i - 1][2], stitches[i][1] - stitches[i - 1][3]) > 90)
  for (const i of marks) {
    if (!i || !stitches[i]) continue
    const p = stitches[i - 1], q = stitches[i], c = q.slice(5)
    // Long trips are cut and restarted, as you would by hand.
    if (Math.hypot(q[0] - p[2], q[1] - p[3]) < 230) out.push([p[2], p[3], q[0], q[1], 3.2, ...c])
    if (rnd() < 0.4) {
      let x = p[2], y = p[3], a = rnd() * 6.28
      for (let n = 0; n < 7; n++) { a += jit(0.7); const nx = x + Math.cos(a) * 9, ny = y + Math.sin(a) * 9; out.push([x, y, nx, ny, 3, ...p.slice(5)]); x = nx; y = ny }
    }
    knot(out, p[2], p[3], 4, p.slice(5))
  }
  return out
}
