// Deterministic, seeded noise utilities (value noise, fbm, ridged, RNG)

export function hash2i(x: number, y: number, seed = 0): number {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1442695041)) | 0
  h = (h ^ (h >>> 13)) | 0
  h = Math.imul(h, 1274126177)
  h = (h ^ (h >>> 16)) | 0
  return (h >>> 0) / 4294967296
}

export function mulberry32(a: number): () => number {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function fade(t: number): number {
  return t * t * (3 - 2 * t)
}

export function vnoise(x: number, y: number, seed = 0): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const a = hash2i(ix, iy, seed)
  const b = hash2i(ix + 1, iy, seed)
  const c = hash2i(ix, iy + 1, seed)
  const d = hash2i(ix + 1, iy + 1, seed)
  const ux = fade(fx)
  const uy = fade(fy)
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

export function fbm(x: number, y: number, oct = 4, seed = 0): number {
  let amp = 0.5
  let freq = 1
  let sum = 0
  let norm = 0
  for (let i = 0; i < oct; i++) {
    sum += amp * vnoise(x * freq, y * freq, seed + i * 101)
    norm += amp
    amp *= 0.5
    freq *= 2.03
  }
  return sum / norm
}

export function ridged(x: number, y: number, oct = 3, seed = 0): number {
  let amp = 0.5
  let freq = 1
  let sum = 0
  let norm = 0
  for (let i = 0; i < oct; i++) {
    const n = 1 - Math.abs(2 * vnoise(x * freq, y * freq, seed + i * 57) - 1)
    sum += amp * n * n
    norm += amp
    amp *= 0.5
    freq *= 2.11
  }
  return sum / norm
}

export function clamp(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v
}

export function smoothstep(a: number, b: number, x: number): number {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

// Minimum distance from point to a polyline
export function polyDist(px: number, pz: number, pts: [number, number][]): number {
  let best = Infinity
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i]
    const [bx, bz] = pts[i + 1]
    const dx = bx - ax
    const dz = bz - az
    const len2 = dx * dx + dz * dz || 1e-6
    let t = ((px - ax) * dx + (pz - az) * dz) / len2
    t = clamp(t, 0, 1)
    const cx = ax + dx * t
    const cz = az + dz * t
    const d = Math.hypot(px - cx, pz - cz)
    if (d < best) best = d
  }
  return best
}
