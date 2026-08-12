import { useMemo } from 'react'
import { angleBetween, along, dist, polar, ramParts, type Point } from './geometry'
import {
  BOOM_CURVE,
  BOOM_PIVOT,
  GROUND_Y,
  RAM_BARREL,
  beamControl,
  computePose,
  type ArmPose,
} from './armPose'
import { computeCamera, viewBox, type Frame } from './camera'

interface ExcavatorArmProps {
  /** 0 = arm curled and tucked, 1 = reached out and dumped. */
  progress: number
}

/*
 * Drawing conventions, kept in one place so the whole machine reads as one
 * sheet rather than a pile of shapes:
 *
 *   AMBER   the structure — house, cab, boom, dipper. The subject of the sheet.
 *   STEEL   bought-in and wearing parts — cylinders, bucket, undercarriage.
 *   FAINT   construction: centre lines, datums, hatching.
 *   NOTE    dimensions and annotation.
 *
 * Weights are in user units but rendered non-scaling (see `.schematic` in
 * index.css), so they behave like pen widths on paper.
 */
const AMBER = '#e9b33d'
const STEEL = '#8b97a5'
const FAINT = '#4c5966'
const NOTE = '#8b97a5'
const VOID = '#08090a'

const W_OUTLINE = 1.6
const W_DETAIL = 1
const W_CONSTRUCTION = 0.7

const p = (pt: Point) => `${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`

/** Ramp a 0–1 value into a later, shorter 0–1 window. */
const fadeIn = (v: number, from: number, to: number) =>
  Math.min(Math.max((v - from) / (to - from), 0), 1)

/**
 * Outline of a bowed, tapered box-section member. Returns the fill path plus the
 * centreline, which the drawing wants as a dashed construction line rather than
 * as a highlight.
 */
function beamPaths(a: Point, b: Point, wA: number, wB: number, curve: number) {
  const n = angleBetween(a, b) + 90
  const ctrl = beamControl(a, b, curve)
  const wMid = (wA + wB) / 2

  const topA = polar(a, -wA, n)
  const topB = polar(b, -wB, n)
  const topC = polar(ctrl, -wMid, n)
  const botA = polar(a, wA, n)
  const botB = polar(b, wB, n)
  const botC = polar(ctrl, wMid, n)

  return {
    fill: `M${p(topA)} Q${p(topC)} ${p(topB)} L${p(botB)} Q${p(botC)} ${p(botA)} Z`,
    centre: `M${p(a)} Q${p(ctrl)} ${p(b)}`,
  }
}

/** Structural member: outlined, section-hatched, with its centreline shown. */
function Beam({
  a,
  b,
  wA,
  wB,
  curve = 0,
}: {
  a: Point
  b: Point
  wA: number
  wB: number
  curve?: number
}) {
  const path = beamPaths(a, b, wA, wB, curve)
  return (
    <g>
      <path d={path.fill} fill={VOID} />
      <path d={path.fill} fill="url(#hatch-amber)" />
      <path d={path.fill} fill="none" stroke={AMBER} strokeWidth={W_OUTLINE} strokeLinejoin="round" />
      <path
        d={path.centre}
        fill="none"
        stroke={FAINT}
        strokeWidth={W_CONSTRUCTION}
        strokeDasharray="9 3 2 3"
      />
    </g>
  )
}

/** Pin joint: bore, and the centre cross that says it is a pin and not a hole. */
function Pin({ at, r }: { at: Point; r: number }) {
  return (
    <g>
      <circle cx={at.x} cy={at.y} r={r} fill={VOID} stroke={STEEL} strokeWidth={W_DETAIL} />
      <circle cx={at.x} cy={at.y} r={r * 0.42} fill="none" stroke={STEEL} strokeWidth={W_CONSTRUCTION} />
      <line
        x1={at.x - r * 1.5}
        y1={at.y}
        x2={at.x + r * 1.5}
        y2={at.y}
        stroke={FAINT}
        strokeWidth={W_CONSTRUCTION}
      />
      <line
        x1={at.x}
        y1={at.y - r * 1.5}
        x2={at.x}
        y2={at.y + r * 1.5}
        stroke={FAINT}
        strokeWidth={W_CONSTRUCTION}
      />
    </g>
  )
}

/**
 * Hydraulic ram.
 *
 * Drawn as an outline at working distance and as a half-section once the camera
 * is close — which is the whole point of the close-up: a sectioned barrel shows
 * the piston travelling and the two chambers changing volume, where an outline
 * can only show the rod getting shorter. `barrelLen` is fixed, so every bit of
 * that travel comes from the pivot geometry rather than a second animation.
 */
function Ram({
  base,
  eye,
  barrelLen,
  barrelWidth,
  rodWidth,
  depth = 0,
  section = 0,
}: {
  base: Point
  eye: Point
  barrelLen: number
  barrelWidth: number
  rodWidth: number
  depth?: number
  section?: number
}) {
  const { angle, barrelEnd } = ramParts(base, eye, barrelLen)
  const capEnd = polar(base, barrelWidth * 0.5, angle)
  const half = barrelWidth / 2
  const rodHalf = rodWidth / 2

  // Rectangle of the barrel, built along the ram axis so it rotates with it.
  const corner = (at: Point, off: number) => polar(at, off, angle + 90)
  const barrelBox = [
    corner(capEnd, -half),
    corner(barrelEnd, -half),
    corner(barrelEnd, half),
    corner(capEnd, half),
  ]
  const boxPath = `M${p(barrelBox[0]!)} L${p(barrelBox[1]!)} L${p(barrelBox[2]!)} L${p(barrelBox[3]!)} Z`

  // Piston position is measured from the cap end, because that is what it
  // physically is: the exposed rod is exactly how far the piston has been
  // driven up the bore. Measuring back from the gland instead runs it the wrong
  // way — full extension would park the piston against the gland.
  const stroke = dist(barrelEnd, eye)
  const piston = polar(capEnd, Math.min(stroke + 8, barrelLen - 12), angle)

  return (
    <g opacity={1 - depth * 0.55}>
      {/* rod */}
      <line
        x1={barrelEnd.x}
        y1={barrelEnd.y}
        x2={eye.x}
        y2={eye.y}
        stroke={VOID}
        strokeWidth={rodWidth}
      />
      <line
        x1={corner(barrelEnd, -rodHalf).x}
        y1={corner(barrelEnd, -rodHalf).y}
        x2={corner(eye, -rodHalf).x}
        y2={corner(eye, -rodHalf).y}
        stroke={STEEL}
        strokeWidth={W_DETAIL}
      />
      <line
        x1={corner(barrelEnd, rodHalf).x}
        y1={corner(barrelEnd, rodHalf).y}
        x2={corner(eye, rodHalf).x}
        y2={corner(eye, rodHalf).y}
        stroke={STEEL}
        strokeWidth={W_DETAIL}
      />

      {/* barrel */}
      <path d={boxPath} fill={VOID} />
      {section > 0 ? null : <path d={boxPath} fill="url(#hatch-steel)" />}
      <path d={boxPath} fill="none" stroke={STEEL} strokeWidth={W_OUTLINE} strokeLinejoin="round" />

      {section > 0 ? (
        <g opacity={section}>
          {/* Sectioned: the wall is cut, so only the wall carries hatching and
              the bore is left open to show what is happening inside it. */}
          <path
            d={`M${p(corner(capEnd, -half))} L${p(corner(barrelEnd, -half))} L${p(corner(barrelEnd, -rodHalf * 1.5))} L${p(corner(capEnd, -rodHalf * 1.5))} Z`}
            fill="url(#hatch-steel)"
            stroke={STEEL}
            strokeWidth={W_CONSTRUCTION}
          />
          <path
            d={`M${p(corner(capEnd, half))} L${p(corner(barrelEnd, half))} L${p(corner(barrelEnd, rodHalf * 1.5))} L${p(corner(capEnd, rodHalf * 1.5))} Z`}
            fill="url(#hatch-steel)"
            stroke={STEEL}
            strokeWidth={W_CONSTRUCTION}
          />
          {/* cap-end chamber, pressurised as the ram extends */}
          <path
            d={`M${p(corner(capEnd, -rodHalf * 1.5))} L${p(corner(piston, -rodHalf * 1.5))} L${p(corner(piston, rodHalf * 1.5))} L${p(corner(capEnd, rodHalf * 1.5))} Z`}
            fill={AMBER}
            opacity={0.16}
          />
          {/* piston, with its seal bands */}
          <path
            d={`M${p(corner(polar(piston, -4, angle), -rodHalf * 1.5))} L${p(corner(polar(piston, 4, angle), -rodHalf * 1.5))} L${p(corner(polar(piston, 4, angle), rodHalf * 1.5))} L${p(corner(polar(piston, -4, angle), rodHalf * 1.5))} Z`}
            fill={VOID}
            stroke={STEEL}
            strokeWidth={W_DETAIL}
          />
          {[-2.2, 2.2].map((d) => (
            <line
              key={d}
              x1={corner(polar(piston, d, angle), -rodHalf * 1.5).x}
              y1={corner(polar(piston, d, angle), -rodHalf * 1.5).y}
              x2={corner(polar(piston, d, angle), rodHalf * 1.5).x}
              y2={corner(polar(piston, d, angle), rodHalf * 1.5).y}
              stroke={AMBER}
              strokeWidth={W_DETAIL}
            />
          ))}
          {/* rod inside the bore, back to the piston face */}
          <line
            x1={piston.x}
            y1={piston.y}
            x2={barrelEnd.x}
            y2={barrelEnd.y}
            stroke={STEEL}
            strokeWidth={W_CONSTRUCTION}
            strokeDasharray="4 2"
          />
          {/* gland and rod seal at the open end */}
          <path
            d={`M${p(corner(polar(barrelEnd, -7, angle), -half))} L${p(corner(barrelEnd, -half))} L${p(corner(barrelEnd, half))} L${p(corner(polar(barrelEnd, -7, angle), half))} Z`}
            fill="url(#hatch-steel)"
            stroke={STEEL}
            strokeWidth={W_DETAIL}
          />
          {/* ports, one per chamber */}
          {[capEnd, polar(barrelEnd, -12, angle)].map((at, i) => (
            <line
              key={i}
              x1={corner(at, -half).x}
              y1={corner(at, -half).y}
              x2={corner(at, -half - 7).x}
              y2={corner(at, -half - 7).y}
              stroke={STEEL}
              strokeWidth={W_DETAIL}
            />
          ))}
        </g>
      ) : null}

      {/* axis */}
      <line
        x1={base.x}
        y1={base.y}
        x2={eye.x}
        y2={eye.y}
        stroke={FAINT}
        strokeWidth={W_CONSTRUCTION}
        strokeDasharray="9 3 2 3"
      />

      <Pin at={base} r={rodWidth * 0.8} />
      <Pin at={eye} r={rodWidth * 0.78} />
    </g>
  )
}

/** Twin cylinders straddling a member: the far one draws first and fainter. */
function RamPair({
  base,
  eye,
  barrelLen,
  barrelWidth,
  rodWidth,
  spread,
  section = 0,
}: {
  base: Point
  eye: Point
  barrelLen: number
  barrelWidth: number
  rodWidth: number
  spread: number
  section?: number
}) {
  const off = (pt: Point) => ({ x: pt.x - spread * 0.5, y: pt.y - spread })
  return (
    <>
      <Ram
        base={off(base)}
        eye={off(eye)}
        barrelLen={barrelLen}
        barrelWidth={barrelWidth}
        rodWidth={rodWidth}
        depth={1}
      />
      <Ram
        base={base}
        eye={eye}
        barrelLen={barrelLen}
        barrelWidth={barrelWidth}
        rodWidth={rodWidth}
        section={section}
      />
    </>
  )
}

/** Dimension line with witness ticks, drawn parallel to a→b. */
function Dimension({
  a,
  b,
  offset,
  text,
  opacity = 1,
  size = 11,
}: {
  a: Point
  b: Point
  offset: number
  text: string
  opacity?: number
  size?: number
}) {
  const n = angleBetween(a, b) + 90
  const from = polar(a, offset, n)
  const to = polar(b, offset, n)
  const mid = along(from, to, 0.5)
  const tick = (at: Point) =>
    `M${p(polar(at, -size * 0.35, n))} L${p(polar(at, size * 0.35, n))}`

  return (
    <g opacity={opacity * 0.75} pointerEvents="none">
      <line x1={a.x} y1={a.y} x2={from.x} y2={from.y} stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      <line x1={b.x} y1={b.y} x2={to.x} y2={to.y} stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={NOTE} strokeWidth={W_CONSTRUCTION} />
      <path d={tick(from)} stroke={NOTE} strokeWidth={W_CONSTRUCTION} />
      <path d={tick(to)} stroke={NOTE} strokeWidth={W_CONSTRUCTION} />
      <text
        x={mid.x}
        y={polar(mid, -size * 0.55, n).y}
        fill={NOTE}
        fontFamily="JetBrains Mono, monospace"
        fontSize={size}
        textAnchor="middle"
      >
        {text}
      </text>
    </g>
  )
}

/**
 * Drawing title block, bottom-right of the sheet. Frame-anchored and sized off
 * the frame, so it holds one on-screen size and never collides with the machine
 * however the camera moves.
 */
function TitleBlock({ frame, reach }: { frame: Frame; reach: number }) {
  const size = frame.w * 0.013
  const w = size * 19
  const h = size * 4.4
  const x = frame.x + frame.w - w - size
  const y = frame.y + frame.h - h - size

  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill={VOID} opacity={0.8} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      <line x1={x} y1={y + h * 0.52} x2={x + w} y2={y + h * 0.52} stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      <text x={x + size * 0.7} y={y + h * 0.36} fill={AMBER} fontFamily="JetBrains Mono, monospace" fontSize={size} letterSpacing={size * 0.14}>
        HYDRAMECH
      </text>
      <text x={x + size * 0.7} y={y + h * 0.86} fill={NOTE} fontFamily="JetBrains Mono, monospace" fontSize={size * 0.86}>
        FRONT END ARR.
      </text>
      <text x={x + w - size * 0.7} y={y + h * 0.86} fill={NOTE} fontFamily="JetBrains Mono, monospace" fontSize={size * 0.86} textAnchor="end">
        {`${reach.toFixed(1)} m`}
      </text>
    </g>
  )
}

/**
 * Figures for the close-up, laid out against the camera frame.
 *
 * An SVG root clips to its viewBox, so a label hung off a part that happens to
 * sit near the edge gets sliced in half. Anchoring the column to the frame keeps
 * every row on the sheet whatever the arm is doing underneath it.
 */
function CylinderCallouts({
  base,
  eye,
  barrelLen,
  frame,
  opacity,
}: {
  base: Point
  eye: Point
  barrelLen: number
  frame: Frame
  opacity: number
}) {
  const { angle, barrelEnd } = ramParts(base, eye, barrelLen)
  const strokeMm = Math.round(dist(barrelEnd, eye) * 24)

  const rows = [
    { at: along(barrelEnd, eye, 0.55), text: `STROKE ${strokeMm} mm` },
    { at: polar(barrelEnd, -4, angle), text: 'GLAND / ROD SEAL' },
    { at: along(base, barrelEnd, 0.62), text: 'PISTON / SEAL BANDS' },
    { at: along(base, barrelEnd, 0.2), text: 'Ø 90 mm · 700 bar' },
  ]

  // Everything scales off the frame, so the type holds one on-screen size
  // through the whole push-in instead of ballooning with the zoom.
  const size = frame.w * 0.019
  const x = frame.x + frame.w * 0.05

  return (
    <g opacity={opacity} pointerEvents="none">
      {rows.map((row, i) => {
        const y = frame.y + frame.h * (0.16 + i * 0.215)
        const w = row.text.length * size * 0.62
        return (
          <g key={row.text}>
            <line
              x1={x + w}
              y1={y}
              x2={row.at.x}
              y2={row.at.y}
              stroke={AMBER}
              strokeWidth={W_CONSTRUCTION}
              opacity={0.55}
            />
            <circle cx={row.at.x} cy={row.at.y} r={size * 0.22} fill={AMBER} />
            <rect
              x={x - size * 0.4}
              y={y - size * 0.9}
              width={w + size * 0.6}
              height={size * 1.7}
              fill={VOID}
              opacity={0.86}
            />
            <line x1={x - size * 0.4} y1={y + size * 0.8} x2={x + w + size * 0.2} y2={y + size * 0.8} stroke={AMBER} strokeWidth={W_CONSTRUCTION} opacity={0.5} />
            <text
              x={x}
              y={y + size * 0.36}
              fill={AMBER}
              fontFamily="JetBrains Mono, monospace"
              fontSize={size}
              letterSpacing={size * 0.06}
            >
              {row.text}
            </text>
          </g>
        )
      })}
    </g>
  )
}

/** Bucket: a wearing part, so steel rather than structure. */
function Bucket({ pose }: { pose: ArmPose }) {
  const { dipperTip, bucket } = pose
  const { lip, heel, back, teeth } = bucket
  const shell = `M${p(dipperTip)} L${p(back)} Q${p(heel)} ${p(lip)} Z`

  return (
    <g>
      <path d={shell} fill={VOID} />
      <path d={shell} fill="url(#hatch-steel)" />
      <path d={shell} fill="none" stroke={STEEL} strokeWidth={W_OUTLINE} strokeLinejoin="round" />
      {/* wear plate along the cutting edge, drawn as an applied part */}
      <path
        d={`M${p(back)} Q${p(heel)} ${p(lip)}`}
        fill="none"
        stroke={STEEL}
        strokeWidth={W_DETAIL}
        strokeDasharray="6 3"
      />
      {teeth.map((tooth, i) => (
        <line
          key={i}
          x1={tooth.root.x}
          y1={tooth.root.y}
          x2={tooth.tip.x}
          y2={tooth.tip.y}
          stroke={STEEL}
          strokeWidth={W_OUTLINE}
          strokeLinecap="round"
        />
      ))}
      <Pin at={dipperTip} r={9} />
    </g>
  )
}

export function ExcavatorArm({ progress }: ExcavatorArmProps) {
  const pose = computePose(progress)
  const {
    boomTip,
    dipperTip,
    bucketTip,
    boomRam,
    dipperRam,
    bucketRam,
    dipperAngle,
    bucket,
    reach,
  } = pose

  const { frame, zoom } = computeCamera(pose, pose.t)
  // The barrel is only sectioned once the camera is close enough to read it.
  const detail = fadeIn(zoom, 0.3, 0.75)
  // Everything belonging to the wide sheet gets out of the way as it pushes in.
  const wide = 1 - fadeIn(zoom, 0.05, 0.45)

  // The machine body never moves — memoised so React skips the subtree on the
  // per-frame scroll re-renders.
  const chassis = useMemo(() => <Chassis />, [])

  const hoseEnd = polar(along(boomTip, dipperTip, 0.2), -30, dipperAngle + 90)

  return (
    <svg
      viewBox={viewBox(frame)}
      className="schematic h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Engineering drawing of a tracked excavator extending its boom, dipper and bucket as the page scrolls, with a sectioned view of the boom cylinder mid-stroke"
    >
      <defs>
        {/* Section hatching. Two weights: structure and bought-in steel. */}
        <pattern id="hatch-amber" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="7" stroke={AMBER} strokeWidth="1" opacity="0.22" />
        </pattern>
        <pattern id="hatch-steel" width="5" height="5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="5" stroke={STEEL} strokeWidth="0.8" opacity="0.3" />
        </pattern>
        {/* Ground is a cut face, so it hatches the other way. */}
        <pattern id="hatch-ground" width="9" height="9" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="9" stroke={FAINT} strokeWidth="1" opacity="0.5" />
        </pattern>
      </defs>

      {/* --- ground datum ---------------------------------------------- */}
      <g opacity={wide}>
        <line x1="60" y1={GROUND_Y} x2="1080" y2={GROUND_Y} stroke={NOTE} strokeWidth={W_DETAIL} />
        <rect x="60" y={GROUND_Y} width="1020" height="26" fill="url(#hatch-ground)" />
        {/* Anchored to the frame, not to the drawing: the camera crops in from
            the left as the arm extends, and a fixed x would slice the label. */}
        <text
          x={frame.x + frame.w * 0.012}
          y={GROUND_Y + 19}
          fill={FAINT}
          fontFamily="JetBrains Mono, monospace"
          fontSize={frame.w * 0.012}
        >
          GROUND DATUM
        </text>
      </g>

      {chassis}

      {/* --- front end ------------------------------------------------- */}
      <Hoses a={BOOM_PIVOT} b={boomTip} curve={BOOM_CURVE} offset={30} />

      <Beam a={BOOM_PIVOT} b={boomTip} wA={25} wB={16} curve={BOOM_CURVE} />

      {/* The pair the camera pushes in on. */}
      <RamPair
        base={boomRam.base}
        eye={boomRam.eye}
        barrelLen={RAM_BARREL.boom}
        barrelWidth={21}
        rodWidth={10.5}
        spread={7}
        section={detail}
      />

      <Hoses a={boomTip} b={hoseEnd} curve={10} offset={4} />
      <Ram
        base={dipperRam.base}
        eye={dipperRam.eye}
        barrelLen={RAM_BARREL.dipper}
        barrelWidth={19}
        rodWidth={9.5}
      />

      <Beam a={boomTip} b={dipperTip} wA={20} wB={13} curve={5} />
      <Pin at={boomTip} r={12} />

      <Ram
        base={bucketRam.base}
        eye={bucketRam.eye}
        barrelLen={RAM_BARREL.bucket}
        barrelWidth={15}
        rodWidth={7.5}
      />

      {/* H-link and dogbone */}
      <g fill="none" stroke={STEEL} strokeWidth={W_OUTLINE} strokeLinecap="round">
        <line x1={bucketRam.eye.x} y1={bucketRam.eye.y} x2={bucket.back.x} y2={bucket.back.y} />
        <line x1={bucketRam.eye.x} y1={bucketRam.eye.y} x2={dipperTip.x} y2={dipperTip.y} />
      </g>

      <Bucket pose={pose} />

      {/* --- dimensions ------------------------------------------------- */}
      {/* Reach belongs to the wide sheet; the cylinder figures to the close-up.
          They cross-fade, so only one set is ever legible. */}
      {wide > 0.01 ? (
        <g opacity={wide}>
          <Dimension
            a={{ x: BOOM_PIVOT.x, y: GROUND_Y }}
            b={{ x: bucketTip.x, y: GROUND_Y }}
            offset={-34}
            text={`${reach.toFixed(1)} m reach`}
          />
          {/* No member dimensions on the boom and dipper: they swing through 48°,
              so any fixed perpendicular offset lands on top of the machine at
              one end of the travel or the other. The reach dimension carries the
              measurement that actually changes. */}
          <TitleBlock frame={frame} reach={reach} />
          {/* witness line dropping the bucket tip to the datum */}
          <line
            x1={bucketTip.x}
            y1={bucketTip.y}
            x2={bucketTip.x}
            y2={GROUND_Y}
            stroke={FAINT}
            strokeWidth={W_CONSTRUCTION}
            strokeDasharray="4 4"
          />
          <circle cx={bucketTip.x} cy={bucketTip.y} r={3} fill={AMBER} />
        </g>
      ) : null}

      {detail > 0.01 ? (
        <CylinderCallouts
          base={boomRam.base}
          eye={boomRam.eye}
          barrelLen={RAM_BARREL.boom}
          frame={frame}
          opacity={detail}
        />
      ) : null}
    </svg>
  )
}

/** Hose pair following a member's top face. */
function Hoses({ a, b, curve, offset }: { a: Point; b: Point; curve: number; offset: number }) {
  const n = angleBetween(a, b) + 90
  const ctrl = beamControl(a, b, curve)
  const build = (o: number) =>
    `M${p(polar(a, -o, n))} Q${p(polar(ctrl, -o, n))} ${p(polar(b, -o, n))}`
  return (
    <g fill="none" stroke={FAINT} strokeWidth={W_DETAIL} strokeLinecap="round">
      <path d={build(offset)} />
      <path d={build(offset + 6)} />
    </g>
  )
}

/** Undercarriage, house and cab — static across the whole scroll. */
function Chassis() {
  const roller = (cx: number) => (
    <g key={cx}>
      <circle cx={cx} cy={475} r="13" fill={VOID} stroke={STEEL} strokeWidth={W_DETAIL} />
      <line x1={cx - 17} y1="475" x2={cx + 17} y2="475" stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      <line x1={cx} y1="458" x2={cx} y2="492" stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
    </g>
  )

  return (
    <g>
      {/* track frame */}
      <path d="M128 452 h300 a22 22 0 0 1 0 46 h-300 a22 22 0 0 1 0 -46 z" fill={VOID} />
      <path
        d="M128 452 h300 a22 22 0 0 1 0 46 h-300 a22 22 0 0 1 0 -46 z"
        fill="none"
        stroke={STEEL}
        strokeWidth={W_OUTLINE}
      />
      {/* grousers, stepped off along the track run */}
      <g opacity="0.6">
        {Array.from({ length: 15 }, (_, i) => 142 + i * 19).map((x) => (
          <line key={x} x1={x} y1="484" x2={x} y2="496" stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
        ))}
      </g>
      {[166, 212, 258, 304, 350, 394].map(roller)}
      {/* idler and drive sprocket sit proud of the roller line */}
      <circle cx="150" cy="475" r="17" fill={VOID} stroke={STEEL} strokeWidth={W_DETAIL} />
      <circle cx="410" cy="475" r="17" fill={VOID} stroke={STEEL} strokeWidth={W_DETAIL} />
      {Array.from({ length: 8 }, (_, i) => i * 45).map((deg) => (
        <line
          key={deg}
          x1={polar({ x: 410, y: 475 }, 13, deg).x}
          y1={polar({ x: 410, y: 475 }, 13, deg).y}
          x2={polar({ x: 410, y: 475 }, 19, deg).x}
          y2={polar({ x: 410, y: 475 }, 19, deg).y}
          stroke={STEEL}
          strokeWidth={W_CONSTRUCTION}
        />
      ))}

      {/* house */}
      <path
        d="M150 392 a10 10 0 0 1 10 -10 h232 a10 10 0 0 1 10 10 v54 a10 10 0 0 1 -10 10 h-232 a10 10 0 0 1 -10 -10 z"
        fill={VOID}
      />
      <path
        d="M150 392 a10 10 0 0 1 10 -10 h232 a10 10 0 0 1 10 10 v54 a10 10 0 0 1 -10 10 h-232 a10 10 0 0 1 -10 -10 z"
        fill="url(#hatch-amber)"
      />
      <path
        d="M150 392 a10 10 0 0 1 10 -10 h232 a10 10 0 0 1 10 10 v54 a10 10 0 0 1 -10 10 h-232 a10 10 0 0 1 -10 -10 z"
        fill="none"
        stroke={AMBER}
        strokeWidth={W_OUTLINE}
      />
      {/* engine bay louvres */}
      <g opacity="0.55">
        {[212, 222, 232, 242, 252].map((x) => (
          <line key={x} x1={x} y1="398" x2={x} y2="438" stroke={AMBER} strokeWidth={W_CONSTRUCTION} />
        ))}
      </g>
      {/* counterweight, called out as a separate casting */}
      <path
        d="M150 400 h52 v48 h-52 a8 8 0 0 1 -8 -8 v-32 a8 8 0 0 1 8 -8 z"
        fill="url(#hatch-steel)"
        stroke={STEEL}
        strokeWidth={W_DETAIL}
      />
      {/* exhaust stack */}
      <path d="M268 382 v-16 h11 v16" fill="none" stroke={STEEL} strokeWidth={W_DETAIL} />
      {/* handrail */}
      <path d="M300 382 v-14 h64 v14" fill="none" stroke={FAINT} strokeWidth={W_DETAIL} />

      {/* cab, behind the boom foot so the arm swings clear */}
      <path d="M214 382 v-66 a10 10 0 0 1 10 -10 h62 a10 10 0 0 1 10 10 v66 z" fill={VOID} />
      <path
        d="M214 382 v-66 a10 10 0 0 1 10 -10 h62 a10 10 0 0 1 10 10 v66 z"
        fill="none"
        stroke={AMBER}
        strokeWidth={W_OUTLINE}
      />
      {/* glazing, shown as an inner outline rather than a reflection */}
      <path d="M222 374 v-54 h66 v54 z" fill="none" stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      <line x1="255" y1="320" x2="255" y2="374" stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      {/* door seam */}
      <line x1="214" y1="330" x2="214" y2="378" stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      {/* beacon */}
      <rect x="246" y="298" width="9" height="9" fill="none" stroke={STEEL} strokeWidth={W_CONSTRUCTION} />

      {/* boom foot casting */}
      <path d="M352 386 h34 v30 h-34 z" fill="url(#hatch-steel)" stroke={STEEL} strokeWidth={W_CONSTRUCTION} />
      <Pin at={BOOM_PIVOT} r={19} />

      {/* slew centreline — the axis the whole upper structure turns about */}
      <line x1="278" y1="360" x2="278" y2="506" stroke={FAINT} strokeWidth={W_CONSTRUCTION} strokeDasharray="9 3 2 3" />
    </g>
  )
}
