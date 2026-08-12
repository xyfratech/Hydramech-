import { motion } from 'framer-motion'

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  /** Play immediately (hero) rather than waiting for the viewport. */
  immediate?: boolean
}

/**
 * Word-by-word mask reveal. Each word sits in an overflow-hidden span and
 * slides up from below the line box, so the type appears to be extruded.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  immediate = false,
}: SplitTextProps) {
  const words = text.split(' ')

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }

  const word = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const } },
  }

  const animateProps = immediate
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: { once: true, margin: '-12% 0px' } }

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      {...animateProps}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[0.08em]"
          aria-hidden
        >
          <motion.span className="inline-block" variants={word}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
