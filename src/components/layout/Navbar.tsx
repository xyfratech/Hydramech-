import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'
import { NAV_LINKS, COMPANY } from '@/data/site'
import { Button } from '@/components/ui/Button'
import { ArrowIcon, CloseIcon, MenuIcon, PhoneIcon } from '@/components/icons'

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll()
  const [condensed, setCondensed] = useState(false)
  const [open, setOpen] = useState(false)

  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  useMotionValueEvent(scrollY, 'change', (v) => setCondensed(v > 48))

  // Lock the page while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-all duration-500 ${
            condensed
              ? 'border-b border-steel-400/10 bg-pit-950/80 backdrop-blur-xl'
              : 'border-b border-transparent bg-transparent'
          }`}
        >
          {/* Three columns rather than `justify-between`: with equal-weight
              outer tracks the links sit on the bar's true centre, instead of
              being pushed off it by the logo and the phone/CTA group having
              different widths. */}
          <div className="mx-auto grid h-[72px] max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
            <a
              href="#top"
              className="group flex items-center justify-self-start"
              aria-label={`${COMPANY.name} home`}
            >
              <img
                src="/brand/logo.png"
                alt={COMPANY.name}
                className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <nav className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-steel-400 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                  <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-amber-brand transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>

            {/* Pinned to the third track so the bar keeps its shape below `lg`,
                where the centre nav is `display:none` and drops out of the grid. */}
            <div className="col-start-3 flex items-center justify-end gap-3">
              <a
                href={`tel:${COMPANY.phones[0]!.replace(/\s/g, '')}`}
                dir="ltr"
                /* Dropped between `lg` and `xl`: that is the band where the
                   centred links are on screen but the bar is not yet wide
                   enough to seat them and the phone without touching. */
                className="hidden items-center gap-2 font-mono text-[0.72rem] text-steel-300 transition-colors hover:text-amber-hot md:flex lg:hidden xl:flex"
              >
                <PhoneIcon className="h-4 w-4" />
                {COMPANY.phones[0]}
              </a>
              <div className="hidden sm:block">
                <Button href="#contact" size="md" icon={<ArrowIcon className="h-4 w-4" />}>
                  Get a quote
                </Button>
              </div>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-full border border-steel-400/20 text-white lg:hidden"
                aria-label="Open menu"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* scroll progress rail */}
        <motion.div
          className="h-[2px] origin-left bg-gradient-to-r from-amber-deep via-amber-brand to-ember"
          style={{ scaleX: progress }}
        />
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-pit-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-[72px] items-center justify-between px-5 sm:px-8">
              <div className="flex items-center">
                <img
                  src="/brand/logo.png"
                  alt={COMPANY.name}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-steel-400/20 text-white"
                aria-label="Close menu"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col px-5 pt-6 sm:px-8">
              {[...NAV_LINKS, { label: 'Contact', href: '#contact' }].map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline justify-between border-b border-steel-400/10 py-5 font-display text-4xl font-bold uppercase text-white transition-colors hover:text-amber-brand"
                >
                  {link.label}
                  <span className="font-mono text-[0.65rem] tracking-widest text-steel-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="px-5 pt-10 sm:px-8">
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  dir="ltr"
                  className="block font-mono text-sm text-amber-brand"
                >
                  {phone}
                </a>
              ))}
              <p className="mt-3 max-w-xs text-sm text-steel-400">{COMPANY.address}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
