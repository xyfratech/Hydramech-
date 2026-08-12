import { angleBetween, dist, type Point } from './geometry'
import { GROUND_Y, computePose } from './armPose'
import type { PhotoLayer, PhotoRig } from './rigPhoto'

interface ExcavatorPhotoProps {
  progress: number
  rig: PhotoRig
}

/**
 * Places one cut-out layer so its near pin lands on `at` and its far pin points
 * along `angle`. Scale comes from the pin-to-pin distance, so the photo is
 * fitted to the kinematic skeleton rather than the other way round — which
 * means the machine can be photographed in any pose.
 */
function Layer({ layer, at, angle }: { layer: SizedLayer; at: Point; angle: number }) {
  const spanPx = dist(layer.pivotPx, layer.farPx)
  const restAngle = angleBetween(layer.pivotPx, layer.farPx)
  const scale = layer.renderSpan / spanPx

  return (
    <g
      transform={`translate(${at.x} ${at.y}) rotate(${(angle - restAngle).toFixed(3)}) scale(${scale.toFixed(5)}) translate(${-layer.pivotPx.x} ${-layer.pivotPx.y})`}
    >
      <image href={layer.src} width={layer.width} height={layer.height} />
    </g>
  )
}

/** A layer plus the SVG-unit length its pin-to-pin span should render at. */
type SizedLayer = PhotoLayer & { renderSpan: number }

export function ExcavatorPhoto({ progress, rig }: ExcavatorPhotoProps) {
  const pose = computePose(progress)
  const {
    boomPivot,
    boomTip,
    dipperTip,
    bucketTip,
    boomAngle,
    dipperAngle,
    bucketAngle,
    reach,
  } = pose

  const bodyScale = rig.body.renderWidth / rig.body.width

  const boom: SizedLayer = { ...rig.boom, renderSpan: dist(boomPivot, boomTip) }
  const dipper: SizedLayer = { ...rig.dipper, renderSpan: dist(boomTip, dipperTip) }
  const bucket: SizedLayer = { ...rig.bucket, renderSpan: dist(dipperTip, bucketTip) }

  return (
    <svg
      viewBox="0 80 1060 470"
      className="h-full w-full"
      role="img"
      aria-label="Tracked excavator extending its boom, dipper and bucket as the page scrolls"
    >
      <defs>
        <radialGradient id="photo-contact" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="photo-glow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#e9b33d" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#e9b33d" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="300" cy={GROUND_Y} rx="270" ry="36" fill="url(#photo-glow)" />
      <line x1="40" y1={GROUND_Y} x2="1020" y2={GROUND_Y} stroke="#39424c" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="278" cy="500" rx="170" ry="22" fill="url(#photo-contact)" />

      {/* Static chassis, anchored by its boom-foot pin so the arm lines up. */}
      <g
        transform={`translate(${boomPivot.x} ${boomPivot.y}) scale(${bodyScale}) translate(${-rig.body.boomPinPx.x} ${-rig.body.boomPinPx.y})`}
      >
        <image href={rig.body.src} width={rig.body.width} height={rig.body.height} />
      </g>

      {/* Drawn tip-last so each joint is overlapped by the segment above it. */}
      <Layer layer={boom} at={boomPivot} angle={boomAngle} />
      <Layer layer={dipper} at={boomTip} angle={dipperAngle} />
      <Layer layer={bucket} at={dipperTip} angle={bucketAngle} />

      <g>
        <line
          x1={bucketTip.x}
          y1={bucketTip.y}
          x2={bucketTip.x + 56}
          y2={bucketTip.y - 48}
          stroke="#e9b33d"
          strokeWidth={1}
          strokeDasharray="3 3"
          opacity={0.65}
        />
        <circle cx={bucketTip.x} cy={bucketTip.y} r={4} fill="#e9b33d" />
        <text
          x={bucketTip.x + 62}
          y={bucketTip.y - 50}
          fill="#e9b33d"
          fontFamily="JetBrains Mono, monospace"
          fontSize="13"
        >
          {`${reach.toFixed(1)} m reach`}
        </text>
      </g>
    </svg>
  )
}
