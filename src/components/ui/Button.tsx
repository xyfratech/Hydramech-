import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useMagnetic } from '@/hooks/useMagnetic'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: 'solid' | 'outline' | 'ghost'
  size?: 'md' | 'lg'
  className?: string
  icon?: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
}

const VARIANTS: Record<NonNullable<ButtonProps['variant']>, string> = {
  solid:
    'bg-amber-brand text-pit-950 hover:bg-amber-hot shadow-[0_0_0_0_rgba(233,179,61,0.5)] hover:shadow-[0_10px_40px_-8px_rgba(233,179,61,0.55)]',
  outline:
    'border border-steel-400/25 text-white hover:border-amber-brand/70 hover:text-amber-hot bg-white/[0.02]',
  ghost: 'text-steel-300 hover:text-amber-hot',
}

const SIZES = {
  md: 'h-11 px-5 text-[0.78rem]',
  lg: 'h-14 px-8 text-[0.86rem]',
}

export function Button({
  children,
  href,
  variant = 'solid',
  size = 'md',
  className = '',
  icon,
  onClick,
  type = 'button',
}: ButtonProps) {
  const magnetic = useMagnetic<HTMLAnchorElement>(0.22)

  const classes = [
    'relative inline-flex items-center justify-center gap-2.5 rounded-full',
    'font-semibold uppercase tracking-[0.14em] font-sans',
    'transition-[background-color,color,border-color,box-shadow] duration-300',
    'select-none whitespace-nowrap',
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(' ')

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon ? (
        <span className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1">
          {icon}
        </span>
      ) : null}
    </>
  )

  if (href) {
    return (
      <motion.a
        ref={magnetic.ref}
        href={href}
        className={`group/btn ${classes}`}
        style={{ x: magnetic.x, y: magnetic.y }}
        onPointerMove={magnetic.onPointerMove}
        onPointerLeave={magnetic.onPointerLeave}
        whileTap={{ scale: 0.96 }}
      >
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`group/btn ${classes}`}
      whileTap={{ scale: 0.96 }}
    >
      {inner}
    </motion.button>
  )
}
