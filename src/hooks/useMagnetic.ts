import { useCallback, useRef } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'
import { useReducedMotion } from './useReducedMotion'

/**
 * Pulls an element toward the cursor while it is hovered, then springs it back.
 * Returns motion values to bind to `style` plus the pointer handlers.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null)
  const reduced = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const config = { stiffness: 220, damping: 18, mass: 0.6 }
  const x = useSpring(rawX, config)
  const y = useSpring(rawY, config)

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      if (reduced || e.pointerType !== 'mouse') return
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength)
      rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength)
    },
    [rawX, rawY, strength, reduced],
  )

  const onPointerLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  return { ref, x, y, onPointerMove, onPointerLeave }
}
