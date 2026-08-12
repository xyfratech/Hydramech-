import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ADVANTAGES } from '@/data/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, RevealGroup, childVariants } from '@/components/ui/Reveal'
import { CylinderCutaway } from '@/components/graphics/CylinderCutaway'

export function Why() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const hatchY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section
      id="why"
      className="relative overflow-hidden border-y border-steel-400/10 bg-pit-950 py-28 sm:py-36"
      ref={ref}
    >
      <motion.div
        aria-hidden
        style={{ y: hatchY }}
        className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] rotate-12 bg-hatch opacity-[0.05]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 / Why HYDRAMECH"
          title="Local knowledge, proper parts"
          lead="Four things customers keep coming back for."
        />

        {/* --- advantage cards ------------------------------------------- */}
        <RevealGroup className="mt-16 grid gap-5 md:grid-cols-2">
          {ADVANTAGES.map((advantage) => {
            const Icon = advantage.icon
            return (
              <motion.article
                key={advantage.title}
                variants={childVariants}
                className="group relative overflow-hidden rounded-2xl border border-steel-400/12 bg-pit-850 p-8 transition-colors duration-500 hover:border-amber-brand/30 sm:p-9"
              >
                {/* underline sweeps in on hover */}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-amber-brand to-transparent transition-transform duration-700 group-hover:scale-x-100" />
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-steel-400/15 bg-pit-800 text-amber-brand transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-[1.4rem] font-bold leading-tight">{advantage.title}</h3>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-steel-400">
                  {advantage.body}
                </p>
              </motion.article>
            )
          })}
        </RevealGroup>

        {/* --- reconditioning panel --------------------------------------- */}
        <Reveal className="mt-5">
          <div className="relative overflow-hidden rounded-2xl border border-steel-400/12 bg-pit-850/60 p-7 sm:p-10">
            {/* corner registration marks */}
            {[
              'left-3 top-3 border-l border-t',
              'right-3 top-3 border-r border-t',
              'left-3 bottom-3 border-b border-l',
              'right-3 bottom-3 border-b border-r',
            ].map((corner) => (
              <span
                key={corner}
                aria-hidden
                className={`absolute h-4 w-4 border-amber-brand/50 ${corner}`}
              />
            ))}

            <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
              <div>
                <div className="mb-6 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel-400">
                  <span>HM-CYL / double acting</span>
                  <span className="text-amber-brand">40–320 mm bore</span>
                </div>
                <CylinderCutaway />
              </div>

              <div>
                <h3 className="text-[1.55rem] font-bold leading-tight">
                  Reconditioning, not just re-sealing
                </h3>
                <p className="mt-3.5 text-[0.94rem] leading-relaxed text-steel-400">
                  Piston seals, rod seals, wear bands and wipers all get replaced, and the bore and
                  rod are inspected before anything is reassembled. A polished-over score mark is
                  the reason most quickly-resealed rams come back.
                </p>
                <p className="mt-5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-amber-brand">
                  Cylinders · up to 700 bar
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
