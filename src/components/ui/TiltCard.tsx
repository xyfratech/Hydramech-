import { useRef, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** Max rotation in degrees at the card's corners. */
  intensity?: number
  /** Amber spotlight that tracks the cursor. */
  glare?: boolean
}

const SPRING = { stiffness: 180, damping: 20, mass: 0.5 }

export function TiltCard({ children, className = '', intensity = 7, glare = true }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useMotionValue(0), SPRING)
  const rotateY = useSpring(useMotionValue(0), SPRING)

  // Hooks stay unconditional — `showGlare` only gates what we render.
  const glareX = useSpring(px, SPRING)
  const glareY = useSpring(py, SPRING)
  const glareBg = useMotionTemplate`radial-gradient(420px circle at calc(${glareX} * 100%) calc(${glareY} * 100%), rgba(233,179,61,0.16), transparent 60%)`

  const showGlare = glare && !reduced

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    px.set(nx)
    py.set(ny)
    rotateY.set((nx - 0.5) * intensity * 2)
    rotateX.set((0.5 - ny) * intensity * 2)
  }

  const handleLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1100, transformStyle: 'preserve-3d' }}
      className={`relative ${className}`}
    >
      {showGlare ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glareBg }}
        />
      ) : null}
      {children}
    </motion.div>
  )
}
