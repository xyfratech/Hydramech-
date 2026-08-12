import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useReducedMotion } from './useReducedMotion'

interface Options {
  target: number
  duration?: number
  decimals?: number
}

/** Eases a number from 0 to `target` the first time the element enters view. */
export function useCountUp<T extends HTMLElement>({ target, duration = 1800, decimals = 0 }: Options) {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setValue(target)
      return
    }

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      // easeOutExpo — fast off the line, settles hard, like a ram bottoming out
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
      const next = target * eased
      setValue(decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next))
      if (t < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, target, duration, decimals, reduced])

  return { ref, value, inView }
}
