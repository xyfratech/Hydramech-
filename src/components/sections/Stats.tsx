import { motion } from 'framer-motion'
import { STATS } from '@/data/site'
import type { Stat } from '@/types'
import { useCountUp } from '@/hooks/useCountUp'

export function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-steel-400/10 bg-pit-900 py-20">
      <div className="absolute inset-0 bg-grid opacity-25" />
      <div className="relative mx-auto grid max-w-[1400px] gap-px overflow-hidden rounded-2xl border border-steel-400/10 bg-steel-400/10 px-0 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <StatCell key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  )
}

function StatCell({ stat, index }: { stat: Stat; index: number }) {
  const { ref, value, inView } = useCountUp<HTMLDivElement>({
    target: stat.value,
    duration: 1900,
    ...(stat.decimals !== undefined ? { decimals: stat.decimals } : {}),
  })

  const display = stat.value >= 1000 ? value.toLocaleString('en-GB') : value.toString()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-pit-900 p-8 transition-colors duration-500 hover:bg-pit-850 sm:p-10"
    >
      <span className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-amber-brand transition-transform duration-500 group-hover:scale-y-100" />

      <div className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-steel-400">
        {stat.label}
      </div>

      <div className="mt-4 flex items-baseline font-display text-[clamp(2.6rem,5vw,3.8rem)] font-bold leading-none text-white">
        {stat.prefix ? <span className="text-amber-brand">{stat.prefix}</span> : null}
        <span className="tabular-nums">{display}</span>
        {stat.suffix ? (
          <span className="text-[0.5em] text-amber-brand">{stat.suffix}</span>
        ) : null}
      </div>

      <p className="mt-3 text-sm text-steel-400">{stat.caption}</p>
    </motion.div>
  )
}
