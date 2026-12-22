// Window bars redrawn from four real ones in Bogotá. Every design is a list of { piece, points } inside a 270 x 210 opening.
export const BOX = { w: 270, h: 210 }
const TAU = Math.PI * 2, { w: W, h: H } = BOX
const bar = (x1, y1, x2, y2) => ({ piece: 'bar', points: [[x1, y1], [x2, y2]] })
const ring = (cx, cy, r) => ({ piece: 'ring', points: Array.from({ length: 41 }, (_, i) => [cx + Math.sin(i / 40 * TAU) * r, cy - Math.cos(i / 40 * TAU) * r]) })
const collar = (x, y, half = 5) => ({ piece: 'collar', points: [[x - half, y], [x + half, y]] })
const spear = (x, y) => ({ piece: 'spear', points: [[x, y + 10], [x - 5, y + 7], [x, y - 5], [x + 5, y + 7], [x, y + 10]] })
// Two strands wound around each other.
const twist = (x, y1, y2) => {
  const n = Math.round((y2 - y1) / 2), strand = (s) => Array.from({ length: n + 1 }, (_, i) => [x + Math.sin(i / 3.2) * 3 * s, y1 + (y2 - y1) * i / n])
  return { piece: 'twist', points: [...strand(1), ...strand(-1).reverse()] }
}

// Iron bent on an anvil: it leaves a point in a heading and rolls up. dir 1 turns clockwise.
const roll = ([x, y], heading, r, dir = 1, turns = 1.35) => {
  const cx = x - Math.sin(heading) * r * dir, cy = y + Math.cos(heading) * r * dir, a0 = heading - dir * Math.PI / 2
  return Array.from({ length: 41 }, (_, i) => { const t = i / 40, a = a0 + dir * t * turns * TAU, q = r * (1 - t * .78); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q] })
}
const bend = (p, a, b, q) => Array.from({ length: 25 }, (_, i) => { const t = i / 24, u = 1 - t; return [0, 1].map((k) => u ** 3 * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t ** 3 * q[k]) })
const angle = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0])
const curl = (points, x = 0, y = 0, sx = 1, sy = 1) => ({ piece: 'curl', points: points.map(([px, py]) => [x + px * sx, y + py * sy]) })

// Photo 1: arms that leave a collar and roll outwards, like a butterfly.
const arm = (w, h) => { const c = [w * .4, -h * .5], e = [w * .52, -h]; return [...bend([0, 0], [w * .26, 0], c, e), ...roll(e, angle(c, e), w * .2, 1, 1.5)] }
const butterfly = (x, y, w, h) => [...[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sy]) => curl(arm(w, h), x, y, sx, sy)), collar(x, y)]
// Photo 2: a C with its back to the frame.
const cee = (len, r) => { const half = [...roll([0, -len / 2 + r], -Math.PI / 2, r, 1, 1.35)].reverse(); return [...half, ...half.map(([x, y]) => [x, -y]).reverse()] }
const turn = (points, quarter) => points.map(([x, y]) => quarter > 0 ? [-y, x] : [y, -x])
// Photo 3: half a lyre, a small roll at the top and a full one at the foot.
const lyre = (w, h) => {
  const top = [3.5, h * .13], a = [3.5, h * .36], b = [w, h * .42], foot = [w, h * .77]
  return [...roll(top, -Math.PI / 2, w * .3, 1, 1.2).reverse(), ...bend(top, a, b, foot), ...roll(foot, angle(b, foot), w * .43, 1, 1.4)]
}

const pick = (rnd, list) => list[Math.floor(rnd() * list.length)]
const both = (items) => [...items, ...items.map((p) => ({ ...p, points: p.points.map(([x, y]) => [W - x, y]) }))] // one leaf, then its mirror

// The first version of each design (n = 0) is the one in the photo; the others are variations.
export const DESIGNS = {
  butterfly(rnd, n = pick(rnd, [0, 1, 2])) {
    const cx = 67.5, half = 42, out = [bar(cx, 0, cx, H), bar(cx - half, 0, cx - half, H), bar(cx + half, 0, cx + half, H)]
    const rows = n === 1 ? [H / 2] : [H * .25, H * .75], step = n === 1 ? 50 : 26, h = n === 1 ? 46 : 19
    for (const y of rows) {
      out.push(bar(0, y, W / 2, y), collar(cx, y))
      for (const s of [-1, 1]) out.push(...butterfly(cx, y + s * step, 42, h))
    }
    if (n === 2) out.push(ring(13, H / 2, 9), ring(122, H / 2, 9))
    return both(out)
  },
  panels(rnd, n = pick(rnd, [0, 1, 2])) {
    const band = n === 2 ? 0 : 40, rows = n === 1 ? 1 : n === 2 ? 2 : 1, w = W / 2, h = (H - band) / rows, out = []
    if (band) {
      const teeth = n === 1 ? 2 : 3
      for (let i = 0; i < teeth; i++) out.push(bar(w / teeth * i, band, w / teeth * (i + .5), 0), bar(w / teeth * (i + .5), 0, w / teeth * (i + 1), band))
      out.push(bar(0, band, w, band))
    }
    for (let j = 0; j < rows; j++) {
      const y0 = band + j * h, cx = w / 2, cy = y0 + h / 2, r = rows === 2 ? 8 : 12, inset = rows === 2 ? 9 : 13
      out.push(bar(0, y0, w, y0 + h), bar(w, y0, 0, y0 + h), collar(cx, cy, 4), bar(0, y0, w, y0))
      const side = cee(h * (rows === 2 ? .56 : .6), r), flat = cee(w * .56, r)
      out.push(curl(side, inset, cy), curl(side, w - inset, cy, -1), curl(turn(flat, 1), cx, y0 + inset), curl(turn(flat, -1), cx, y0 + h - inset))
    }
    return both(out)
  },
  lyre(rnd, n = pick(rnd, [0, 1, 2])) {
    const out = [bar(0, 18, W / 2, 18), bar(0, H - 18, W / 2, H - 18)], tall = H - 36, spots = n === 1 ? [34, 101] : [67.5]
    for (const x of spots) {
      out.push(bar(x, 0, x, H), collar(x, H / 2, 4))
      const w = n === 1 ? 23 : 29, half = lyre(w, tall / 2)
      for (const sx of [1, -1]) out.push(curl(half, x, n === 2 ? H / 2 : 18, sx, 1), curl(half, x, n === 2 ? H / 2 : H - 18, sx, -1))
    }
    for (const x of n === 1 ? [67.5] : [22, 113]) out.push(twist(x, 18, H - 18), bar(x, 0, x, 18), bar(x, H - 18, x, H))
    return both(out)
  },
  garden(rnd, n = pick(rnd, [0, 1, 2])) {
    const out = [], step = 33.75, tops = n === 2 ? [16, H - 16 - step] : [n === 1 ? 88 : 58]
    for (const y of tops) {
      out.push(bar(0, y, W / 2, y), bar(0, y + step, W / 2, y + step))
      for (let i = 0; i < 4; i++) {
        const x = step * (i + .5), e = [9.5, 4.5]
        out.push(ring(x, y + step / 2, 14.4))
        const hook = [...bend([0, 12], [4, 12], [8.5, 9], e), ...roll(e, -1.4, 3.6, -1, .9)]
        out.push(curl(hook, x, y + step / 2), curl(hook, x, y + step / 2, -1))
      }
    }
    const y = tops[0]
    for (let i = 1; i < 4; i++) {
      const x = step * i
      if (n === 2) out.push(bar(x, 0, x, H))
      else out.push(bar(x, y - 12, x, H), spear(x, y - 20), bar(x - step / 2, 0, x - step / 2, y))
    }
    if (n !== 2) out.push(bar(step * 3.5, 0, step * 3.5, y))
    return both(out)
  },
}
export const PIECES = {
  bar: { name: 'Bar', sample: [bar(21, 2, 21, 38)] },
  twist: { name: 'Twist', sample: [twist(21, 2, 38)] },
  curl: { name: 'Curl', sample: [curl(cee(37, 10), 11, 20)] },
  ring: { name: 'Ring', sample: [ring(21, 20, 14)] },
  collar: { name: 'Collar', sample: [bar(21, 2, 21, 38), collar(21, 20, 6)] },
  spear: { name: 'Spear', sample: [bar(21, 18, 21, 38), spear(21, 9)] },
}
export const path = ({ points }) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')
