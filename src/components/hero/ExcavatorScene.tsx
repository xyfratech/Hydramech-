import { useMemo } from 'react'
import { motion, type MotionValue, useTransform } from 'framer-motion'
import { ExcavatorRig } from '@/components/graphics/ExcavatorRig'

interface ExcavatorSceneProps {
  /** Scroll progress from 0 to 1 representing the full timeline. */
  progress: MotionValue<number>
}

// Generate deterministic atmospheric floating dust/spark particles
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: (i * 17) % 100,
  y: (i * 23) % 100,
  size: 1.5 + (i % 3) * 1.2,
  duration: 8 + (i % 5) * 3,
  delay: (i % 4) * 1.5,
  opacity: 0.2 + (i % 4) * 0.15,
}))

export function ExcavatorScene({ progress }: ExcavatorSceneProps) {
  // Excavator arm extension (starts folding/moving as camera approaches)
  const armPoseProgress = useTransform(progress, [0, 0.45], [0, 0.75])

  // Camera zoom toward hydraulic cylinder/boom (0% -> 40%)
  const cameraScale = useTransform(progress, [0, 0.2, 0.4, 0.55], [1, 1.15, 2.8, 5.5])
  const cameraX = useTransform(progress, [0, 0.2, 0.4, 0.55], ['0%', '-5%', '-25%', '-45%'])
  const cameraY = useTransform(progress, [0, 0.2, 0.4, 0.55], ['0%', '-2%', '-15%', '-28%'])
  const sceneOpacity = useTransform(progress, [0.42, 0.55], [1, 0])

  const particleGroup = useMemo(
    () => (
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-amber-brand/80 blur-[0.5px]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
            }}
            animate={{
              y: ['0px', '-40px', '0px'],
              x: ['0px', `${(p.id % 2 === 0 ? 1 : -1) * 15}px`, '0px'],
              opacity: [p.opacity, p.opacity * 1.5, p.opacity],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    ),
    []
  )

  return (
    <motion.div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ opacity: sceneOpacity }}
    >
      {/* Background Volumetric Lighting & Atmospheric Mesh */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-1/2 left-1/2 h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(233,179,61,0.12)_0%,rgba(13,15,17,0.8)_70%)] blur-[90px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-pit-900 via-pit-900/80 to-transparent" />
      </div>

      {particleGroup}

      {/* Camera-Tracked Machine Container */}
      <motion.div
        className="relative flex w-full max-w-[1080px] items-center justify-center origin-[55%_42%]"
        style={{
          scale: cameraScale,
          x: cameraX,
          y: cameraY,
        }}
      >
        <MotionExcavatorRig progress={armPoseProgress} />
      </motion.div>
    </motion.div>
  )
}

function MotionExcavatorRig({ progress }: { progress: MotionValue<number> }) {
  const [currentProgress, setCurrentProgress] = useTransformState(progress)
  return <ExcavatorRig progress={currentProgress} />
}

/** Utility hook to sample Framer MotionValue into component state for SVG poses */
function useTransformState(value: MotionValue<number>): [number, (v: number) => void] {
  const [state, setState] = useTransformStateInternal(value)
  return [state, setState]
}

import { useState, useEffect } from 'react'

function useTransformStateInternal(value: MotionValue<number>) {
  const [state, setState] = useState(value.get())
  useEffect(() => {
    return value.on('change', (latest) => setState(latest))
  }, [value])
  return [state, setState] as const
}
