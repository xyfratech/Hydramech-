export interface Point {
  x: number
  y: number
}

export const RAD = Math.PI / 180

/** Point at `length` from `origin` along `angle` (degrees, 0 = +x, CW positive in SVG space). */
export function polar(origin: Point, length: number, angle: number): Point {
  return {
    x: origin.x + Math.cos(angle * RAD) * length,
    y: origin.y + Math.sin(angle * RAD) * length,
  }
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function dist(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y)
}

export function angleBetween(a: Point, b: Point): number {
  return Math.atan2(b.y - a.y, b.x - a.x) / RAD
}

/** Point `t` of the way from a to b. */
export function along(a: Point, b: Point, t: number): Point {
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) }
}

/** Unit vector perpendicular to a→b, scaled by `offset`, added to `p`. */
export function offsetNormal(a: Point, b: Point, p: Point, offset: number): Point {
  const len = dist(a, b) || 1
  const nx = -(b.y - a.y) / len
  const ny = (b.x - a.x) / len
  return { x: p.x + nx * offset, y: p.y + ny * offset }
}

/**
 * Geometry for a two-piece hydraulic ram spanning `base` → `eye`.
 * `barrelLen` is absolute, not a fraction of the span: a real barrel is a fixed
 * casting and only the rod moves. Size it as a fraction of the total instead and
 * the exposed rod stays a constant proportion of the ram, so the cylinder reads
 * as frozen however far the arm swings. See `RAM_BARREL` in `armPose`.
 */
export function ramParts(base: Point, eye: Point, barrelLen: number) {
  const total = dist(base, eye)
  const barrel = Math.min(barrelLen, total - 4)
  const angle = angleBetween(base, eye)
  const barrelEnd = polar(base, barrel, angle)
  return { angle, total, barrelEnd, extension: total - barrel }
}
