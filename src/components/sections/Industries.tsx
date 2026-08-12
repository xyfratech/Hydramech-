import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { INDUSTRIES, INDUSTRIES_INTRO } from '@/data/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowIcon } from '@/components/icons'

export function Industries() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0]!.id)
  const active = INDUSTRIES.find((i) => i.id === activeId) ?? INDUSTRIES[0]!
  const ActiveIcon = active.icon

  return (
    <section id="industries" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading eyebrow="03 / Industries we serve" title="Built around the Eastern Province" lead={INDUSTRIES_INTRO} />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* --- selector ------------------------------------------------ */}
          <div className="flex flex-col">
            {INDUSTRIES.map((industry, i) => {
              const isActive = industry.id === activeId
              const Icon = industry.icon
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setActiveId(industry.id)}
                  className="group relative border-t border-steel-400/12 py-6 text-left last:border-b"
                >
                  <div className="flex items-center justify-between gap-5">
                    <div className="flex items-center gap-5">
                      <span
                        className={`font-mono text-[0.66rem] tabular-nums transition-colors ${
                          isActive ? 'text-amber-brand' : 'text-steel-400'
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <Icon
                        className={`h-6 w-6 shrink-0 transition-colors duration-300 ${
                          isActive ? 'text-amber-brand' : 'text-steel-400 group-hover:text-steel-200'
                        }`}
                      />
                      <span
                        className={`font-display text-[clamp(1.35rem,2.8vw,2.1rem)] font-bold uppercase leading-none transition-colors duration-300 ${
                          isActive ? 'text-white' : 'text-steel-400 group-hover:text-steel-200'
                        }`}
                      >
                        {industry.name}
                      </span>
                    </div>
                    <motion.span
                      animate={{ rotate: isActive ? 90 : 0, opacity: isActive ? 1 : 0.35 }}
                      transition={{ duration: 0.35 }}
                      className="shrink-0 text-amber-brand"
                    >
                      <ArrowIcon className="h-5 w-5" />
                    </motion.span>
                  </div>

                  <motion.span
                    className="absolute inset-x-0 bottom-0 h-px origin-left bg-amber-brand"
                    initial={false}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </button>
              )
            })}
          </div>

          {/* --- detail --------------------------------------------------- */}
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-steel-400/12 bg-pit-850 p-8 sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-amber-brand/10 blur-3xl" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <span className="grid h-16 w-16 place-items-center rounded-2xl border border-amber-brand/30 bg-amber-brand/10 text-amber-brand">
                  <ActiveIcon className="h-8 w-8" />
                </span>

                <h3 className="mt-7 text-[2rem] font-bold leading-tight">{active.name}</h3>
                <p className="mt-4 max-w-lg text-[1rem] leading-relaxed text-steel-400">
                  {active.blurb}
                </p>

                <div className="mt-9">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel-400">
                    We supply
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {active.serves.map((item, i) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + i * 0.06, duration: 0.35 }}
                        className="rounded-full border border-steel-400/18 bg-pit-800 px-4 py-2 font-mono text-[0.72rem] text-steel-200"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
