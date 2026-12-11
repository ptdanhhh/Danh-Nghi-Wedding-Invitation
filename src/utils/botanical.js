/**
 * Procedural botanical line art (grasses, sprigs, laurel leaves).
 * Deterministic: the same seed always draws the same plant,
 * so the envelope looks identical on every visit.
 */

// Small seeded random generator
export function seeded(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const r = (n) => Math.round(n * 10) / 10

/** A single almond-shaped leaf starting at (x,y), pointing along `angle`. */
export function leafPath(x, y, angle, length, widthRatio = 0.3) {
  const tx = x + Math.cos(angle) * length
  const ty = y + Math.sin(angle) * length
  const mx = (x + tx) / 2
  const my = (y + ty) / 2
  const w = length * widthRatio
  const px = Math.cos(angle + Math.PI / 2) * w
  const py = Math.sin(angle + Math.PI / 2) * w
  return `M${r(x)} ${r(y)} Q${r(mx + px)} ${r(my + py)} ${r(tx)} ${r(ty)} Q${r(mx - px)} ${r(my - py)} ${r(x)} ${r(y)}`
}

/** Quadratic bezier helpers */
const qPoint = (p0, c, p1, t) => [
  (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t ** 2 * p1[0],
  (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t ** 2 * p1[1],
]
const qTangent = (p0, c, p1, t) =>
  Math.atan2(
    2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]),
    2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0])
  )

/** Field of wild grasses / sprigs, returns an array of path strings. */
export function makeSprigs({ seed = 1, width = 400, height = 700, count = 8 }) {
  const rand = seeded(seed)
  const paths = []
  for (let i = 0; i < count; i++) {
    const x = rand() * width
    const y = height * (0.45 + rand() * 0.6)
    const len = 140 + rand() * 280
    const ang = -Math.PI / 2 + (rand() - 0.5) * 1.1
    const bend = (rand() - 0.5) * 0.9
    const end = [x + Math.cos(ang) * len, y + Math.sin(ang) * len]
    const ctrl = [
      (x + end[0]) / 2 + Math.cos(ang + Math.PI / 2) * len * bend * 0.5,
      (y + end[1]) / 2 + Math.sin(ang + Math.PI / 2) * len * bend * 0.5,
    ]
    paths.push(`M${r(x)} ${r(y)} Q${r(ctrl[0])} ${r(ctrl[1])} ${r(end[0])} ${r(end[1])}`)

    const leaves = 7 + Math.floor(rand() * 9)
    const fern = rand() > 0.5
    for (let k = 1; k <= leaves; k++) {
      const t = k / (leaves + 1)
      const [px, py] = qPoint([x, y], ctrl, end, t)
      const tan = qTangent([x, y], ctrl, end, t)
      const size = (12 + rand() * 14) * (1.1 - t * 0.6)
      const sides = fern ? [1, -1] : [k % 2 ? 1 : -1]
      sides.forEach((side) => {
        const a = tan + side * (0.45 + rand() * 0.35)
        paths.push(leafPath(px, py, a, size, fern ? 0.22 : 0.32))
      })
    }
  }
  return paths
}

/** Laurel branch following a circular arc (used by the crest). */
export function makeLaurel({ cx, cy, radius, from, to, leaves = 10, size = 13, seed = 7 }) {
  const rand = seeded(seed)
  const toRad = (d) => (d * Math.PI) / 180
  const a0 = toRad(from)
  const a1 = toRad(to)
  const p = (a) => [cx + Math.cos(a) * radius, cy + Math.sin(a) * radius]
  const [sx, sy] = p(a0)
  const [ex, ey] = p(a1)
  const sweep = a1 > a0 ? 1 : 0
  const stem = `M${r(sx)} ${r(sy)} A${radius} ${radius} 0 0 ${sweep} ${r(ex)} ${r(ey)}`
  const out = []
  for (let i = 0; i < leaves; i++) {
    const t = (i + 0.5) / leaves
    const a = a0 + (a1 - a0) * t
    const [px, py] = p(a)
    const dir = a + (sweep ? Math.PI / 2 : -Math.PI / 2) // growth direction along arc
    const s = size * (1 - t * 0.35) * (0.9 + rand() * 0.2)
    out.push(leafPath(px, py, dir - 0.62, s))
    out.push(leafPath(px, py, dir + 0.62, s))
  }
  out.push(leafPath(ex, ey, a1 + (sweep ? Math.PI / 2 : -Math.PI / 2), size * 0.7))
  return { stem, leaves: out }
}
