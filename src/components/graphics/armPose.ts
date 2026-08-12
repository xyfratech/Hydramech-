import { along, angleBetween, dist, lerp, polar, type Point } from './geometry'

/* ---- Fixed frame geometry (SVG user units, viewBox 0 80 1060 470) -------- */
export const BOOM_PIVOT: Point = { x: 368, y: 398 }
export const BOOM_LEN = 232
export const DIPPER_LEN = 186
export const BUCKET_LEN = 104
export const GROUND_Y = 512

/** Boom ram foot, on the front-bottom corner of the house. */
export const BOOM_CYL_BASE: Point = { x: 396, y: 452 }

/**
 * Real excavator booms are gooseneck-curved, not straight bars. This is the
 * peak deviation of the boom centreline from the straight chord, in the
 * member's "up" direction.
 */
export const BOOM_CURVE = 15

/** Arm posture at each end of the scroll range, in degrees. */
export const POSE = {
  boom: { from: -62, to: -14 },
  dipper: { from: 64, to: 16 },
  bucket: { from: 100, to: 10 },
}

/**
 * Ram lug placement, as (fraction along the member, perpendicular standoff).
 * These are not decorative: a lug too close to its joint leaves the ram at a
 * near-constant length while the arm swings, so the ram reads as frozen. These
 * values were solved so each ram travels 18–28 % of its extended length —
 * tall standoffs on the rod eyes are what real arm and bucket linkages use.
 * If you move one, re-check the swing before trusting it.
 */
export const LUGS = {
  boomEye: 0.4,
  dipperBase: { at: 0.58, off: 34 },
  dipperEye: { at: 0.04, off: 56 },
  bucketBase: { at: 0.355, off: 22 },
  bucketEye: { at: 0.058, off: 40 },
}

export interface RamPose {
  base: Point
  eye: Point
}

/**
 * Barrel length of each ram, in SVG user units.
 *
 * Derived rather than authored: a cylinder is fully closed at its shortest
 * working length, so the barrel is that length less a little for the gland and
 * the rod eye. Everything past it is exposed chrome, which is what the close-up
 * is there to show — sample the pose range once at module load and the numbers
 * stay correct if `POSE` or `LUGS` are ever retuned.
 */
export const RAM_BARREL = (() => {
  const min = { boom: Infinity, dipper: Infinity, bucket: Infinity }
  for (let i = 0; i <= 120; i++) {
    const pose = computePose(i / 120)
    min.boom = Math.min(min.boom, dist(pose.boomRam.base, pose.boomRam.eye))
    min.dipper = Math.min(min.dipper, dist(pose.dipperRam.base, pose.dipperRam.eye))
    min.bucket = Math.min(min.bucket, dist(pose.bucketRam.base, pose.bucketRam.eye))
  }
  const closed = 0.93
  return {
    boom: min.boom * closed,
    dipper: min.dipper * closed,
    bucket: min.bucket * closed,
  }
})()

export interface ArmPose {
  t: number
  boomAngle: number
  dipperAngle: number
  bucketAngle: number
  boomPivot: Point
  boomTip: Point
  dipperTip: Point
  bucketTip: Point
  boomRam: RamPose
  dipperRam: RamPose
  bucketRam: RamPose
  bucket: {
    lip: Point
    heel: Point
    back: Point
    teeth: { root: Point; tip: Point }[]
  }
  /** Metres of horizontal reach, for the live readout. */
  reach: number
}

/**
 * Point at fraction `f` along a beam that bows by `curve` units at its middle.
 * Modelled as a quadratic Bézier; the control point sits at twice the peak
 * deviation because a quadratic only reaches half way to its control.
 */
export function onBeam(a: Point, b: Point, f: number, curve = 0): Point {
  if (curve === 0) return along(a, b, f)
  const mid = along(a, b, 0.5)
  const ctrl = polar(mid, -curve * 2, angleBetween(a, b) + 90)
  const u = 1 - f
  return {
    x: u * u * a.x + 2 * u * f * ctrl.x + f * f * b.x,
    y: u * u * a.y + 2 * u * f * ctrl.y + f * f * b.y,
  }
}

/** Control point of the bowed centreline — needed to draw the beam itself. */
export function beamControl(a: Point, b: Point, curve: number): Point {
  return polar(along(a, b, 0.5), -curve * 2, angleBetween(a, b) + 90)
}

/**
 * Poses the whole front end from a single 0–1 value. Every joint, ram pivot
 * and bucket vertex is derived here, so the vector renderer and the photo
 * renderer stay in lockstep.
 */
export function computePose(progress: number): ArmPose {
  const t = Math.min(Math.max(progress, 0), 1)

  const boomAngle = lerp(POSE.boom.from, POSE.boom.to, t)
  const dipperAngle = boomAngle + lerp(POSE.dipper.from, POSE.dipper.to, t)
  const bucketAngle = dipperAngle + lerp(POSE.bucket.from, POSE.bucket.to, t)

  const boomTip = polar(BOOM_PIVOT, BOOM_LEN, boomAngle)
  const dipperTip = polar(boomTip, DIPPER_LEN, dipperAngle)
  const bucketTip = polar(dipperTip, BUCKET_LEN, bucketAngle)

  // Lugs on the boom ride the bowed centreline, or they float off the casting.
  const boomRamEye = onBeam(BOOM_PIVOT, boomTip, LUGS.boomEye, BOOM_CURVE)
  const dipperRamBase = polar(
    onBeam(BOOM_PIVOT, boomTip, LUGS.dipperBase.at, BOOM_CURVE),
    -LUGS.dipperBase.off,
    boomAngle + 90,
  )
  const dipperRamEye = polar(
    along(boomTip, dipperTip, LUGS.dipperEye.at),
    -LUGS.dipperEye.off,
    dipperAngle + 90,
  )
  const bucketRamBase = polar(
    along(boomTip, dipperTip, LUGS.bucketBase.at),
    -LUGS.bucketBase.off,
    dipperAngle + 90,
  )
  const bucketRamEye = polar(
    along(dipperTip, bucketTip, LUGS.bucketEye.at),
    -LUGS.bucketEye.off,
    bucketAngle + 90,
  )

  const heel = polar(dipperTip, 88, bucketAngle + 58)
  const back = polar(dipperTip, 50, bucketAngle + 104)
  const teeth = Array.from({ length: 4 }, (_, i) => {
    const root = along(heel, bucketTip, 0.58 + i * 0.14)
    return { root, tip: polar(root, 19, bucketAngle - 4) }
  })

  return {
    t,
    boomAngle,
    dipperAngle,
    bucketAngle,
    boomPivot: BOOM_PIVOT,
    boomTip,
    dipperTip,
    bucketTip,
    boomRam: { base: BOOM_CYL_BASE, eye: boomRamEye },
    dipperRam: { base: dipperRamBase, eye: dipperRamEye },
    bucketRam: { base: bucketRamBase, eye: bucketRamEye },
    bucket: { lip: bucketTip, heel, back, teeth },
    // Scaled so the readout spans a believable working envelope.
    reach: 2.1 + (dist(BOOM_PIVOT, bucketTip) - 250) / 62,
  }
}
