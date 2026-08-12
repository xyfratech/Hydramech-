import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/*
 * Same sheet conventions as the hero machine (see ExcavatorArm): amber is the
 * subject, steel is bought-in and wearing parts, faint is construction, and
 * weights are pen widths held constant by `.schematic` in index.css.
 */
const AMBER = '#e9b33d'
const STEEL = '#8b97a5'
const FAINT = '#4c5966'
const VOID = '#08090a'

const W_OUTLINE = 1.6
const W_DETAIL = 1
const W_CONSTRUCTION = 0.7

/*
 * Geometry in viewBox units, centred on AXIS.
 *
 * The rod is a fixed length pinned to the piston, so the eye always sits
 * exactly one rod from the piston face. Barrel and travel are sized so the eye
 * clears the gland when fully retracted and stays on the sheet when fully out —
 * the previous drawing translated the eye independently of the rod, which left
 * it floating in space with a gap where the rod should have been.
 */
const AXIS = 100
const BARREL = { x0: 56, x1: 330, half: 44 }
const BORE = { x0: 66, x1: 320, half: 34 }
const PISTON = { retracted: 82, extended: 232, half: 14 }
const ROD = { len: 290, half: 13 }
const EYE_R = 20
const PORT_A = 104
const PORT_B = 286

/** Full stroke in millimetres, for the live readout. */
const STROKE_MM = 1000

/**
 * Half-section of a double-acting cylinder. The piston sweeps the bore on a
 * loop; both chambers are drawn from the live piston position, so their volumes
 * are always right, and fluid dashes run into whichever port is driving.
 */
export function CylinderCutaway() {
  const reduced = useReducedMotion()
  const raw = useMotionValue(0)
  const stroke = useSpring(raw, { stiffness: 40, damping: 14, mass: 1.1 })
  const [extending, setExtending] = useState(true)

  useEffect(() => {
    if (reduced) {
      raw.set(0.62)
      return
    }
    let alive = true
    const cycle = () => {
      if (!alive) return
      const out = raw.get() <= 0.5
      raw.set(out ? 0.94 : 0.06)
      setExtending(out)
    }
    cycle()
    const id = window.setInterval(cycle, 2600)
    return () => {
      alive = false
      window.clearInterval(id)
    }
  }, [raw, reduced])

  const pistonX = useTransform(stroke, [0, 1], [PISTON.retracted, PISTON.extended])
  const eyeX = useTransform(pistonX, (v) => v + ROD.len)

  // Chambers are derived from the piston, never animated separately.
  const capW = useTransform(pistonX, (v) => Math.max(v - PISTON.half - BORE.x0, 0))
  const rodX = useTransform(pistonX, (v) => v + PISTON.half)
  const rodW = useTransform(pistonX, (v) => Math.max(BORE.x1 - v - PISTON.half, 0))

  const barWidth = useTransform(stroke, [0, 1], ['18%', '96%'])

  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 560 220"
        className="schematic w-full"
        role="img"
        aria-label="Half-section engineering drawing of a double-acting hydraulic cylinder, piston sweeping the bore"
      >
        <defs>
          <pattern id="cc-hatch" width="5" height="5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="5" stroke={STEEL} strokeWidth="0.8" opacity="0.3" />
          </pattern>
          <clipPath id="cc-bore">
            <rect x={BORE.x0} y={AXIS - BORE.half} width={BORE.x1 - BORE.x0} height={BORE.half * 2} />
          </clipPath>
        </defs>

        {/* --- barrel: the wall is cut, so only the wall hatches ---------- */}
        <rect
          x={BARREL.x0}
          y={AXIS - BARREL.half}
          width={BARREL.x1 - BARREL.x0}
          height={BARREL.half * 2}
          fill={VOID}
        />
        {[-1, 1].map((side) => (
          <rect
            key={side}
            x={BARREL.x0}
            y={side < 0 ? AXIS - BARREL.half : AXIS + BORE.half}
            width={BARREL.x1 - BARREL.x0}
            height={BARREL.half - BORE.half}
            fill="url(#cc-hatch)"
            stroke={STEEL}
            strokeWidth={W_CONSTRUCTION}
          />
        ))}
        <rect
          x={BARREL.x0}
          y={AXIS - BARREL.half}
          width={BARREL.x1 - BARREL.x0}
          height={BARREL.half * 2}
          fill="none"
          stroke={STEEL}
          strokeWidth={W_OUTLINE}
        />

        {/* --- chambers, sized by the piston ------------------------------ */}
        <g clipPath="url(#cc-bore)">
          <motion.rect
            x={BORE.x0}
            y={AXIS - BORE.half}
            height={BORE.half * 2}
            fill={AMBER}
            opacity={extending ? 0.2 : 0.08}
            style={{ width: capW }}
          />
          <motion.rect
            y={AXIS - BORE.half}
            height={BORE.half * 2}
            fill={AMBER}
            opacity={extending ? 0.08 : 0.2}
            style={{ x: rodX, width: rodW }}
          />
        </g>

        {/* --- rod: fixed length, pinned to the piston -------------------- */}
        <motion.rect
          y={AXIS - ROD.half}
          width={ROD.len}
          height={ROD.half * 2}
          fill={VOID}
          stroke={STEEL}
          strokeWidth={W_DETAIL}
          style={{ x: pistonX }}
        />

        {/* --- piston and seal bands -------------------------------------- */}
        <motion.g style={{ x: pistonX }}>
          <rect
            x={-PISTON.half}
            y={AXIS - BORE.half}
            width={PISTON.half * 2}
            height={BORE.half * 2}
            fill={VOID}
            stroke={STEEL}
            strokeWidth={W_DETAIL}
          />
          {[-7, 0, 7].map((d) => (
            <line
              key={d}
              x1={d}
              y1={AXIS - BORE.half}
              x2={d}
              y2={AXIS + BORE.half}
              stroke={AMBER}
              strokeWidth={W_DETAIL}
            />
          ))}
        </motion.g>

        {/* --- gland and rod seal ----------------------------------------- */}
        <rect
          x={BARREL.x1 - 16}
          y={AXIS - BARREL.half}
          width={16}
          height={BARREL.half * 2}
          fill="url(#cc-hatch)"
          stroke={STEEL}
          strokeWidth={W_DETAIL}
        />

        {/* --- cap-end mount ----------------------------------------------- */}
        <rect x={BARREL.x0 - 14} y={AXIS - 16} width={14} height={32} fill={VOID} stroke={STEEL} strokeWidth={W_DETAIL} />
        <Eye cx={BARREL.x0 - 14 - EYE_R} />

        {/* --- rod eye, always exactly one rod from the piston ------------- */}
        <motion.g style={{ x: eyeX }}>
          <Eye cx={0} />
        </motion.g>

        {/* --- ports and flow ---------------------------------------------- */}
        {[
          { x: PORT_A, label: 'PORT A', live: extending },
          { x: PORT_B, label: 'PORT B', live: !extending },
        ].map((port) => (
          <g key={port.label}>
            <rect
              x={port.x - 11}
              y={AXIS - BARREL.half - 16}
              width={22}
              height={16}
              fill={VOID}
              stroke={STEEL}
              strokeWidth={W_DETAIL}
            />
            <line
              x1={port.x}
              y1="18"
              x2={port.x}
              y2={AXIS - BARREL.half - 16}
              stroke={port.live ? AMBER : FAINT}
              strokeWidth={port.live ? 2.4 : W_DETAIL}
              strokeDasharray="7 6"
              className={port.live && !reduced ? '[animation:flow-dash_1.1s_linear_infinite]' : undefined}
            />
            <text
              x={port.x}
              y="12"
              fill={port.live ? AMBER : FAINT}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              textAnchor="middle"
            >
              {port.label}
            </text>
          </g>
        ))}

        {/* --- centreline --------------------------------------------------- */}
        <line
          x1="10"
          y1={AXIS}
          x2="550"
          y2={AXIS}
          stroke={FAINT}
          strokeWidth={W_CONSTRUCTION}
          strokeDasharray="12 4 3 4"
        />

        {/* --- stroke dimension --------------------------------------------- */}
        <g>
          <line x1={PISTON.retracted} y1="176" x2={PISTON.extended} y2="176" stroke={STEEL} strokeWidth={W_CONSTRUCTION} />
          {[PISTON.retracted, PISTON.extended].map((x) => (
            <line key={x} x1={x} y1="170" x2={x} y2="182" stroke={STEEL} strokeWidth={W_CONSTRUCTION} />
          ))}
          <line
            x1={PISTON.retracted}
            y1={AXIS + BORE.half}
            x2={PISTON.retracted}
            y2="176"
            stroke={FAINT}
            strokeWidth={W_CONSTRUCTION}
            strokeDasharray="3 3"
          />
          <line
            x1={PISTON.extended}
            y1={AXIS + BORE.half}
            x2={PISTON.extended}
            y2="176"
            stroke={FAINT}
            strokeWidth={W_CONSTRUCTION}
            strokeDasharray="3 3"
          />
          <StrokeLabel stroke={stroke} />
        </g>

        <text x={BARREL.x1 + 26} y="176" fill={FAINT} fontFamily="JetBrains Mono, monospace" fontSize="10">
          Ø 90 mm ROD · 700 BAR
        </text>
      </svg>

      {/* --- pressure readout ------------------------------------------- */}
      <div className="mt-5 flex items-center gap-4">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-steel-400">
          Line pressure
        </span>
        <div className="relative h-2 flex-1 border border-steel-400/25 bg-pit-900">
          <motion.div className="h-full bg-amber-brand/70" style={{ width: barWidth }} />
          {/* graduations, so the bar reads as an instrument rather than a meter */}
          <div className="pointer-events-none absolute inset-0 flex justify-between">
            {Array.from({ length: 11 }, (_, i) => (
              <span key={i} className="w-px bg-steel-400/25" />
            ))}
          </div>
        </div>
        <span className="font-mono text-[0.72rem] tabular-nums text-amber-brand">
          <PressureLabel stroke={stroke} />
        </span>
      </div>
    </div>
  )
}

/** Clevis eye: bore, boss and centre cross, matching the machine's pins. */
function Eye({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={AXIS} r={EYE_R} fill={VOID} stroke={STEEL} strokeWidth={W_DETAIL} />
      <circle cx={cx} cy={AXIS} r={EYE_R * 0.42} fill="none" stroke={STEEL} strokeWidth={W_CONSTRUCTION} />
      <line x1={cx - EYE_R * 1.4} y1={AXIS} x2={cx + EYE_R * 1.4} y2={AXIS} stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
      <line x1={cx} y1={AXIS - EYE_R * 1.4} x2={cx} y2={AXIS + EYE_R * 1.4} stroke={FAINT} strokeWidth={W_CONSTRUCTION} />
    </g>
  )
}

function StrokeLabel({ stroke }: { stroke: MotionValue<number> }) {
  const text = useTransform(stroke, (v) => `${Math.round(v * STROKE_MM)} / ${STROKE_MM} mm`)
  return (
    <motion.text
      x={(PISTON.retracted + PISTON.extended) / 2}
      y="196"
      fill={AMBER}
      fontFamily="JetBrains Mono, monospace"
      fontSize="11"
      textAnchor="middle"
    >
      {text}
    </motion.text>
  )
}

function PressureLabel({ stroke }: { stroke: MotionValue<number> }) {
  const text = useTransform(stroke, (v) => `${Math.round(84 + v * 266)} bar`)
  return <motion.span>{text}</motion.span>
}
