import type { ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  /** Seconds for one full pass. Larger = slower. */
  speed?: number
  reverse?: boolean
  className?: string
  pauseOnHover?: boolean
}

/**
 * CSS-driven infinite marquee. The track holds the content twice and moves
 * -50%, so the seam lands exactly where the loop restarts.
 */
export function Marquee({
  children,
  speed = 30,
  reverse = false,
  className = '',
  pauseOnHover = true,
}: MarqueeProps) {
  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div
        className={`flex w-max shrink-0 ${pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''}`}
        style={{
          animation: `marquee-x ${speed}s linear infinite`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
