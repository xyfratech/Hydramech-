import { motion } from 'framer-motion'
import { PRODUCTS } from '@/data/site'
import type { Product } from '@/types'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, childVariants } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { ArrowIcon } from '@/components/icons'

export function Products() {
  return (
    <section id="products" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="01 / Products"
          title="A complete range of hydraulic components"
          lead="From pumps and motors to cylinders and accessories — all available for immediate supply and technical support. Hover a card for the specification."
          action={
            <Button href="#contact" variant="outline" icon={<ArrowIcon className="h-4 w-4" />}>
              Request a catalogue
            </Button>
          }
        />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <motion.div key={product.id} variants={childVariants} className="h-full">
              <ProductCard product={product} />
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card group tab-index-0 focus:outline-none" tabIndex={0}>
      {/* Full clarity Product image */}
      <img
        src={product.image}
        alt={product.name}
        className="card__image"
        loading="lazy"
      />

      {/* Front face (Clean layout with code badge and title) */}
      <div className="card__front">
        <div className="flex items-start justify-end z-10">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-amber-brand bg-pit-950/85 px-2.5 py-1 rounded border border-amber-brand/30 backdrop-blur-md">
            {product.code}
          </span>
        </div>

        <div className="z-10">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-amber-brand font-semibold mb-1">
            {product.tagline}
          </p>
          <p className="card__title">{product.name}</p>
        </div>
      </div>

      {/* Flip content layer on hover (rotateX cubic-bezier reveal) */}
      <div className="card__content">
        <div>
          <div className="flex items-center justify-between border-b border-steel-400/15 pb-3 mb-3">
            <p className="card__title text-amber-brand text-xl">{product.name}</p>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel-400">
              {product.code}
            </span>
          </div>

          <p className="card__description">{product.description}</p>

          <dl className="mt-4 space-y-2 border-t border-dashed border-steel-400/15 pt-3">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-2">
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-steel-400">
                  {spec.label}
                </dt>
                <dd className="font-mono text-[0.75rem] text-white bg-pit-800/80 px-2 py-0.5 rounded border border-steel-400/10">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="pt-3 border-t border-steel-400/15 flex items-center justify-between">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-amber-brand hover:text-amber-hot font-bold transition-colors"
          >
            Enquire Now
            <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          {product.featured && (
            <span className="font-mono text-[0.6rem] uppercase tracking-widest text-amber-brand bg-amber-brand/10 border border-amber-brand/40 px-2 py-0.5 rounded">
              Featured
            </span>
          )}
        </div>
      </div>

      {product.featured ? (
        <span className="absolute right-0 top-0 h-14 w-14 z-20 bg-[linear-gradient(225deg,rgba(233,179,61,0.9)_0%,rgba(233,179,61,0.9)_50%,transparent_50%)] pointer-events-none" />
      ) : null}
    </div>
  )
}
