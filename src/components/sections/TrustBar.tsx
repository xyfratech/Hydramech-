import { Marquee } from '@/components/ui/Marquee'
import { ADVANTAGES, SECTORS } from '@/data/site'

export function TrustBar() {
  return (
    <section className="relative border-y border-steel-400/10 bg-pit-950 py-9">
      <div className="mx-auto mb-7 max-w-[1400px] px-5 sm:px-8">
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-steel-400">
          Supplying the Eastern Province
        </p>
      </div>

      <Marquee speed={40} className="mask-fade-x">
        {SECTORS.map((name) => (
          <span
            key={name}
            className="flex items-center gap-6 px-8 font-display text-2xl font-semibold uppercase tracking-tight text-steel-400 transition-colors duration-300 hover:text-white sm:text-3xl"
          >
            {name}
            <span className="h-1.5 w-1.5 rotate-45 bg-amber-brand/60" />
          </span>
        ))}
      </Marquee>

      <Marquee speed={54} reverse className="mask-fade-x mt-6">
        {ADVANTAGES.map((item) => (
          <span
            key={item.title}
            className="mx-3 flex items-center gap-2 rounded-full border border-steel-400/15 px-5 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-brand" />
            {item.title}
          </span>
        ))}
      </Marquee>
    </section>
  )
}
