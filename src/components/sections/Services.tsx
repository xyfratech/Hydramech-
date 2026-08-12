import { motion } from 'framer-motion'
import { SERVICES } from '@/data/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, childVariants } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { ArrowIcon } from '@/components/icons'

export function Services() {
  return (
    <section id="services" className="relative border-y border-steel-400/10 bg-pit-950 py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="02 / Services"
          title="Supplied, fitted and commissioned"
          lead="We do not stop at handing over the part. Assemblies are crimped on site, systems are commissioned by the people who designed them, and failures get diagnosed properly."
          action={
            <Button href="#contact" variant="outline" icon={<ArrowIcon className="h-4 w-4" />}>
              Talk to an engineer
            </Button>
          }
        />

        <RevealGroup className="mt-16 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.id}
                variants={childVariants}
                className="group relative overflow-hidden rounded-2xl border border-steel-400/12 bg-pit-850 p-8 transition-colors duration-500 hover:border-amber-brand/35 sm:p-10"
              >
                {/* amber wash that rises on hover */}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-amber-brand/[0.07] to-transparent transition-all duration-500 group-hover:h-full" />

                <div className="relative flex items-start justify-between gap-6">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-steel-400/15 bg-pit-800 text-amber-brand transition-all duration-500 group-hover:border-amber-brand/40 group-hover:bg-amber-brand group-hover:text-pit-950">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className="font-mono text-[0.62rem] tabular-nums tracking-[0.2em] text-steel-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="relative mt-7 text-[1.5rem] font-bold leading-tight">
                  {service.name}
                </h3>
                <p className="relative mt-3.5 max-w-md text-[0.95rem] leading-relaxed text-steel-400">
                  {service.body}
                </p>
              </motion.article>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
