import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * A machined ring that trails the pointer and opens up over interactive
 * elements. Mouse-only — it never renders on touch or for reduced motion.
 */
export function Cursor() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ring = { stiffness: 380, damping: 30, mass: 0.35 }
  const rx = useSpring(x, ring)
  const ry = useSpring(y, ring)

  useEffect(() => {
    if (reduced) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    setEnabled(true)

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target as HTMLElement | null
      setActive(Boolean(el?.closest('a, button, [role="button"], input, select, textarea')))
    }
    const onLeave = () => {
      x.set(-100)
      y.set(-100)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [x, y, reduced])

  if (!enabled) return null

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden lg:block"
        style={{ x: rx, y: ry }}
      >
        <motion.span
          className="block rounded-full border border-amber-brand"
          animate={{
            width: active ? 44 : 26,
            height: active ? 44 : 26,
            x: active ? -22 : -13,
            y: active ? -22 : -13,
            opacity: active ? 1 : 0.6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden lg:block"
        style={{ x, y }}
      >
        <span className="block h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-hot" />
      </motion.div>
    </>
  )
}
