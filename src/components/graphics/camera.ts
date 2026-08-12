import { along, lerp, polar, type Point } from './geometry'
import { BOOM_PIVOT, type ArmPose } from './armPose'

export interface Frame {
  x: number
  y: number
  w: number
  h: number
}

/**
 * Static envelope of the chassis: shadow to the left of the idler, beacon on
 * the cab roof, contact shadow under the tracks.
 */
const CHASSIS = { minX: 104, minY: 294, maxX: 452, maxY: 528 }

/**
 * Clear space kept between the machine and the edge of frame. The fit is always
 * width-limited, so this is the one number that sets how large the machine is
 * drawn — every unit of padding is a unit the machine does not get.
 */
const PAD = 12

/**
 * Smallest frame that still contains the whole machine at this pose.
 *
 * Hard-coded wide frames were cropping the rear of the tracks once the arm
 * reached out, because a frame tight enough to suit the curled pose is too
 * small for the extended one. Fitting the live pose instead means no part of
 * the machine is ever cut off, at any scroll position, whatever the arm is
 * doing. The cost is that the frame widens as the arm extends, so the machine
 * is drawn smaller at full reach — that is the machine's own 3:1 silhouette,
 * not slack in the layout.
 */
function contentBounds(pose: ArmPose): Frame {
  let minX = CHASSIS.minX
  let minY = CHASSIS.minY
  let maxX = CHASSIS.maxX
  let maxY = CHASSIS.maxY

  const add = (pt: Point) => {
    minX = Math.min(minX, pt.x)
    maxX = Math.max(maxX, pt.x)
    minY = Math.min(minY, pt.y)
    maxY = Math.max(maxY, pt.y)
  }

  const { boomTip, dipperTip, bucketTip, bucket, boomRam, dipperRam, bucketRam } = pose
  for (const pt of [
    boomTip,
    dipperTip,
    bucketTip,
    bucket.lip,
    bucket.back,
    bucket.heel,
    boomRam.base,
    boomRam.eye,
    dipperRam.base,
    dipperRam.eye,
    bucketRam.base,
    bucketRam.eye,
  ]) {
    add(pt)
  }
  for (const tooth of bucket.teeth) add(tooth.tip)

  // Hoses ride clear of each member's top face, above the pins.
  add(polar(BOOM_PIVOT, -42, pose.boomAngle + 90))
  add(polar(boomTip, -42, pose.boomAngle + 90))
  add(polar(dipperTip, -42, pose.dipperAngle + 90))

  // Nothing is reserved beyond the bucket: the reach readout became a dimension
  // running back along the ground datum, and the title block is anchored to the
  // frame itself. Both sit inside these bounds already.

  return {
    x: minX - PAD,
    y: minY - PAD,
    w: maxX - minX + PAD * 2,
    h: maxY - minY + PAD * 2,
  }
}

/** Side of the square frame at full push-in, in user units. */
const CLOSE_SIZE = 215

/**
 * Scroll window of the cylinder close-up. The hold is deliberately long: the
 * boom ram only travels its full stroke across the whole swing, so a short hold
 * would show a rod that barely moves.
 */
export const ZOOM = { in: 0.12, hold: 0.2, release: 0.52, out: 0.64 }

/** Hermite ease — flat at both ends, so the push-in has no visible start or stop. */
function smoothstep(a: number, b: number, v: number): number {
  const t = Math.min(Math.max((v - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}

function frameLerp(a: Frame, b: Frame, t: number): Frame {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    w: lerp(a.w, b.w, t),
    h: lerp(a.h, b.h, t),
  }
}

/** 0 = wide on the machine, 1 = boom cylinder filling the frame. */
export function zoomAmount(t: number): number {
  return t <= ZOOM.release
    ? smoothstep(ZOOM.in, ZOOM.hold, t)
    : 1 - smoothstep(ZOOM.release, ZOOM.out, t)
}

/**
 * Camera for a scroll position. The close frame is centred on the live ram
 * midpoint rather than a fixed point, so the hold tracks the cylinder as the
 * boom swings underneath it instead of letting it drift out of shot.
 */
export function computeCamera(pose: ArmPose, t: number): { frame: Frame; zoom: number } {
  const zoom = zoomAmount(t)
  const wide = contentBounds(pose)
  if (zoom === 0) return { frame: wide, zoom }

  const mid = along(pose.boomRam.base, pose.boomRam.eye, 0.5)
  const close: Frame = {
    x: mid.x - CLOSE_SIZE / 2,
    y: mid.y - CLOSE_SIZE / 2,
    w: CLOSE_SIZE,
    h: CLOSE_SIZE,
  }
  return { frame: frameLerp(wide, close, zoom), zoom }
}

export function viewBox(f: Frame): string {
  return `${f.x.toFixed(1)} ${f.y.toFixed(1)} ${f.w.toFixed(1)} ${f.h.toFixed(1)}`
}
