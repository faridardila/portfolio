// Window bars built from five pieces. Every design is a list of { piece, points } inside a 270 x 210 opening.
export const BOX = { w: 270, h: 210 }
const TAU = Math.PI * 2
const bar = (x1, y1, x2, y2) => ({ piece: 'bar', points: [[x1, y1], [x2, y2]] })
const arc = (cx, cy, r, a0, a1, piece = 'arch') => {
  const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / TAU * 48))
  return { piece, points: Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] }) }
}
const ring = (cx, cy, r) => arc(cx, cy, r, 0, TAU, 'ring')
const diamond = (cx, cy, rx, ry) => ({ piece: 'diamond', points: [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy], [cx, cy - ry]] })
// A C-shaped scroll standing on its back: both ends roll inwards.
const curl = (x, y, len, r, side = 1, turn = 0) => {
  const half = [], steps = 44
  for (let i = steps; i >= 0; i--) {
    const t = i / steps, a = Math.PI + t * TAU * 1.35, q = r * (1 - t * .8)
    half.push([r + Math.cos(a) * q, -len / 2 + r + Math.sin(a) * q])
  }
  const c = Math.cos(turn), s = Math.sin(turn)
  return { piece: 'curl', points: [...half, ...half.map(([px, py]) => [px, -py]).reverse()].map(([px, py]) => [x + (px * side) * c - py * s, y + (px * side) * s + py * c]) }
}
const pick = (rnd, list) => list[Math.floor(rnd() * list.length)]
const { w: W, h: H } = BOX

// Where a ray from (cx, cy) at angle a meets the frame.
const edge = (cx, cy, a) => {
  const c = Math.cos(a), s = Math.sin(a)
  const t = Math.min(c > 1e-6 ? (W - cx) / c : c < -1e-6 ? -cx / c : Infinity, s > 1e-6 ? (H - cy) / s : s < -1e-6 ? -cy / s : Infinity)
  return [cx + c * t, cy + s * t]
}

export const DESIGNS = {
  sun(rnd) {
    const cx = W / 2, cy = H, out = [], n = pick(rnd, [10, 12, 14]), r = pick(rnd, [34, 42]), R = pick(rnd, [100, 112])
    out.push(arc(cx, cy, r, Math.PI, TAU), arc(cx, cy, R, Math.PI, TAU), arc(cx, cy, r * .5, Math.PI, TAU))
    for (let i = 1; i < n; i++) {
      const a = Math.PI + Math.PI * i / n, [ex, ey] = edge(cx, cy, a), c = Math.cos(a), s = Math.sin(a)
      if (i % 2) {
        out.push(bar(cx + c * r, cy + s * r, cx + c * (R - 22), cy + s * (R - 22)), ring(cx + c * (R - 11), cy + s * (R - 11), 9))
      } else out.push(bar(cx + c * r, cy + s * r, ex, ey))
    }
    out.push(curl(12, 40, 58, 14, 1), curl(W - 12, 40, 58, 14, -1))
    return out
  },
  scrolls(rnd) {
    const out = [], r = pick(rnd, [15, 17]), top = pick(rnd, [36, 44]), low = H - top
    out.push(bar(0, top, W, top), bar(0, low, W, low))
    const mid = H / 2, len = low - top - 8, crown = pick(rnd, [ring, (x, y, s) => diamond(x, y, s, s)])
    for (let i = 0; i < 3; i++) {
      const x = 45 + i * 90
      out.push(curl(x - 3, mid, len, r, -1), curl(x + 3, mid, len, r, 1), diamond(x, mid, 0, 0))
      if (i) out.push(bar(i * 90, 0, i * 90, H))
    }
    for (let i = 0; i < 9; i++) {
      const x = 15 + i * 30
      if (i % 3 !== 0 || i === 0) out.push(crown(x, top / 2, Math.min(12, top / 2 - 5)), crown(x, H - top / 2, Math.min(12, top / 2 - 5)))
      else out.push(crown(x, top / 2, Math.min(12, top / 2 - 5)), crown(x, H - top / 2, Math.min(12, top / 2 - 5)))
    }
    return out.filter((p) => !(p.piece === 'diamond' && p.points[0][1] === p.points[2][1]))
  },
  diamonds(rnd) {
    const out = [], cols = pick(rnd, [2, 4]), rows = pick(rnd, [2, 3]), dx = W / cols, dy = H / rows, inner = pick(rnd, [.42, .55])
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = dx * (i + .5), y = dy * (j + .5)
      out.push(diamond(x, y, dx / 2, dy / 2), diamond(x, y, dx / 2 * inner, dy / 2 * inner))
      out.push(bar(x, y - dy / 2, x, y - dy / 2 * inner), bar(x, y + dy / 2 * inner, x, y + dy / 2))
    }
    for (let i = 1; i < cols; i++) for (let j = 1; j < rows; j++) out.push(ring(dx * i, dy * j, cols === 2 ? 15 : 10))
    for (let i = 1; i < cols; i++) out.push(bar(dx * i, 0, dx * i, dy / 2 - 0), bar(dx * i, H - dy / 2, dx * i, H))
    return out
  },
  modern(rnd) {
    const out = [], xs = [0, 34, 78, 135, 192, 236, W], levels = [52, 84, 126, 158]
    for (const x of xs.slice(1, -1)) out.push(bar(x, 0, x, H))
    const flip = rnd() < .5
    for (let i = 0; i < 3; i++) {
      const a = pick(rnd, levels.slice(0, 2)), b = pick(rnd, levels.slice(2)), x0 = xs[i], x1 = xs[i + 1], cx = (x0 + x1) / 2, r = (x1 - x0) / 2 - 3
      for (const m of [0, 1]) {
        const X = (x) => m ? W - x : x, up = m && flip
        const ya = up ? H - b : a, yb = up ? H - a : b
        out.push(bar(X(x0), ya, X(x1), ya), bar(X(x0), yb, X(x1), yb))
        if (i === 1) out.push(ring(X(cx), (ya + yb) / 2, Math.min(r, (yb - ya) / 2 - 3)))
        else if (i === 2) out.push(diamond(X(cx), (ya + yb) / 2, r + 3, (yb - ya) / 2), ring(X(cx), up ? yb + (H - yb) / 2 : ya / 2, Math.min(r, 16)))
        else out.push(arc(X(cx), up ? H : 0, r + 3, up ? Math.PI : 0, up ? TAU : Math.PI), arc(X(cx), up ? 0 : H, r + 3, up ? 0 : Math.PI, up ? Math.PI : TAU))
      }
    }
    return out
  },
}
export const PIECES = {
  bar: { name: 'Bar', sample: [bar(8, 34, 34, 6)] },
  arch: { name: 'Arch', sample: [arc(21, 31, 16, Math.PI, TAU)] },
  ring: { name: 'Ring', sample: [ring(21, 20, 14)] },
  diamond: { name: 'Diamond', sample: [diamond(21, 20, 13, 16)] },
  curl: { name: 'Curl', sample: [curl(10, 20, 38, 10, 1)] },
}
export const path = ({ points }) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')
