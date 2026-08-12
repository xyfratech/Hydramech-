import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { SplitText } from './SplitText'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  lead?: string
  align?: 'left' | 'center'
  action?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  action,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
        >
          <span className="h-px w-8 bg-amber-brand" />
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-amber-brand">
            {eyebrow}
          </span>
        </motion.div>

        <h2 className="text-[clamp(2.4rem,6vw,4.6rem)] font-bold">
          <SplitText text={title} />
        </h2>

        {lead ? (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-steel-400"
          >
            {lead}
          </motion.p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
