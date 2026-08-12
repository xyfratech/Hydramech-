import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { SplitText } from '@/components/ui/SplitText'
import { ExcavatorRig } from '@/components/graphics/ExcavatorRig'
import { ArrowIcon, CheckIcon } from '@/components/icons'

const PROOF = ['25+ years in the Eastern Province', 'Up to 700 bar', 'On-site crimping & repair']

interface Beat {
  at: number
  label: string
  title: string
  body: string
  reading: string
}

/**
 * Copy beats keyed to how far the arm has swung. The first beat runs long on
 * purpose: it has to cover the camera's whole push-in on the boom cylinder
 * (`ZOOM` in `graphics/camera`), or the copy would be talking about hose while
 * the frame is filled by a ram.
 */
const BEATS: Beat[] = [
  {
    at: 0,
    label: 'Cylinders',
    title: 'Cylinders, new or reconditioned',
    body: 'From 40 mm to 320 mm bore, rated to 700 bar. Supplied from stock or rebuilt in our workshop — seals, wear bands and wipers replaced, bore and rod inspected before anything goes back together.',
    reading: '40–320 mm bore · 700 bar',
  },
  {
    at: 0.66,
    label: 'Hose & fittings',
    title: 'Crimped on site, not shipped in',
    body: 'SAE and ISO specification hose with the full range of fittings, crimped in the workshop or at your machine by a mobile unit. A hose failure should not become a recovery job.',
    reading: 'SAE / ISO · on-site crimping',
  },
  {
    at: 0.84,
    label: 'Repair',
    title: 'Diagnosed properly, then repaired',
    body: 'We identify the root cause rather than replacing parts until the symptom disappears. Mobile and static equipment repair across the Eastern Province, including motor rewinding.',
    reading: 'Mobile & static · motor rewinding',
  },
]

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.0005 })

  const [t, setT] = useState(0)
  useMotionValueEvent(smooth, 'change', setT)

  // The headline holds the frame at the top, then hands over to the ram beats.
  const introOpacity = useTransform(smooth, [0, 0.16], [1, 0])
  const introY = useTransform(smooth, [0, 0.16], [0, -40])
  const beatsOpacity = useTransform(smooth, [0.1, 0.22], [0, 1])
  const railScale = useTransform(smooth, [0, 1], [0, 1])
  const cueOpacity = useTransform(smooth, [0, 0.08], [1, 0])

  const active = BEATS.reduce((acc, beat, i) => (t >= beat.at ? i : acc), 0)

  return (
    <section id="top" className="relative bg-pit-900">
      {/* Tall track: 340vh of scroll drives one pinned frame. */}
      <div ref={ref} className="relative h-[340vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {/* --- backdrop -------------------------------------------- */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-grid opacity-[0.5]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_0%,rgba(233,179,61,0.13),transparent_70%)]" />
            <motion.div
              aria-hidden
              className="absolute right-[-14%] top-[10%] h-[620px] w-[620px] rounded-full opacity-40 blur-[110px]"
              style={{
                background:
                  'conic-gradient(from 0deg, #e9b33d33, transparent 40%, #ff6a2b22, transparent 75%)',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
            />
            <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-pit-900 to-transparent" />
          </div>

          {/* The navbar clearance lives here, not on the pinned frame: `h-full`
              resolves against the frame's full height, so padding on the frame
              pushed this column 72px past the bottom of the viewport and took
              the progress rail off screen with it. */}
          <div className="mx-auto flex h-full max-w-[1400px] flex-col px-5 pt-[72px] sm:px-8">
            <div className="grid flex-1 items-center gap-6 lg:grid-cols-[0.66fr_1.34fr]">
              {/* --- copy column ------------------------------------- */}
              <div className="relative order-2 lg:order-1">
                {/* intro: the marketing headline */}
                <motion.div style={{ opacity: introOpacity, y: introY }}>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mb-5 inline-flex items-center gap-3 rounded-full border border-amber-brand/25 bg-amber-brand/[0.07] py-1.5 pl-2 pr-4"
                  >
                    <span className="relative grid h-6 w-6 place-items-center">
                      <span className="absolute inset-0 rounded-full bg-amber-brand/30 [animation:pulse-ring_2.4s_ease-out_infinite]" />
                      <span className="h-2 w-2 rounded-full bg-amber-brand" />
                    </span>
                    <span className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-amber-hot">
                      On-site service · fast response
                    </span>
                  </motion.div>

                  <h1 className="font-display text-[clamp(2.9rem,7.4vw,6rem)] font-bold leading-[0.86] text-white">
                    <SplitText text="Hydraulic power" immediate delay={0.3} />
                    <br />
                    <span className="text-amber-brand">
                      <SplitText text="for the Eastern" immediate delay={0.42} />
                    </span>
                    <br />
                    <span className="relative inline-block">
                      <SplitText text="Province." immediate delay={0.54} />
                      <motion.span
                        className="absolute -bottom-1 left-0 h-[6px] w-full origin-left bg-hatch opacity-70"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </span>
                  </h1>

                  <motion.p
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-5 max-w-md text-[1rem] leading-relaxed text-steel-400"
                  >
                    Pumps, motors, valves, cylinders, hose and complete power units — supplied
                    for immediate delivery, crimped and commissioned on site, and backed by 25
                    years of field experience in Dammam.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 flex flex-wrap items-center gap-4"
                  >
                    <Button href="#contact" size="lg" icon={<ArrowIcon className="h-4 w-4" />}>
                      Get a quote
                    </Button>
                    <Button href="#products" size="lg" variant="outline">
                      See the range
                    </Button>
                  </motion.div>

                  <motion.ul
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 1.25 }}
                    className="mt-6 hidden flex-wrap gap-x-7 gap-y-3 sm:flex"
                  >
                    {PROOF.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-steel-300">
                        <CheckIcon className="h-4 w-4 shrink-0 text-amber-brand" />
                        {item}
                      </li>
                    ))}
                  </motion.ul>
                </motion.div>

                {/* beats: swapped in as the arm starts to move */}
                <motion.div
                  style={{ opacity: beatsOpacity }}
                  className="pointer-events-none absolute inset-x-0 top-0"
                >
                  <div className="mb-6 flex items-center gap-3">
                    <span className="h-px w-8 bg-amber-brand" />
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-amber-brand">
                      What we supply and service
                    </span>
                  </div>

                  <h2 className="max-w-md text-[clamp(1.7rem,3.6vw,2.9rem)] font-bold">
                    The parts that stop the job when they fail.
                  </h2>

                  <div className="relative mt-8 min-h-[240px]">
                    {BEATS.map((beat, i) => (
                      <motion.div
                        key={beat.label}
                        animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : 16 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-x-0 top-0"
                      >
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-brand/25 bg-amber-brand/[0.07] px-3 py-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-brand" />
                          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-amber-hot">
                            {beat.label}
                          </span>
                        </div>
                        <h3 className="text-[1.55rem] font-bold leading-tight">{beat.title}</h3>
                        <p className="mt-3 max-w-md text-[0.93rem] leading-relaxed text-steel-400">
                          {beat.body}
                        </p>
                        <p className="mt-4 font-mono text-[0.72rem] tabular-nums text-white">
                          {beat.reading}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* --- machine ------------------------------------------- */}
              {/* `self-stretch` opts this column out of the row's `items-center`
                  so the rig gets the full frame height to scale into. */}
              <div className="order-1 self-stretch lg:order-2">
                {/* `meet` centres the drawing in the column; the lift sits it a
                    little above centre, where it balances against the copy.
                    The negative margin reclaims the container's own right
                    padding — width the drawing can use without taking any from
                    the copy column, and it stops at the container edge so it
                    can never be clipped by the frame's `overflow-hidden`. */}
                <div className="relative mx-auto h-full min-h-[300px] w-full max-w-[1200px] lg:w-[calc(100%+2rem)] lg:-translate-y-[10%]">
                  <ExcavatorRig progress={t} />
                </div>
              </div>
            </div>

            {/* --- progress rail --------------------------------------- */}
            <div className="flex items-center gap-4 pb-5">
              <div className="relative h-px flex-1 bg-steel-400/15">
                <motion.div
                  className="absolute inset-y-0 left-0 w-full origin-left bg-amber-brand"
                  style={{ scaleX: railScale }}
                />
                {BEATS.map((beat) => (
                  <span
                    key={beat.at}
                    className="absolute -top-[3px] h-[7px] w-[7px] -translate-x-1/2 rotate-45 bg-pit-900 ring-1 ring-steel-400/40"
                    style={{ left: `${beat.at * 100}%` }}
                  />
                ))}
              </div>
              <span className="font-mono text-[0.66rem] tabular-nums text-steel-400">
                {String(Math.round(t * 100)).padStart(3, '0')}%
              </span>
              <motion.span
                style={{ opacity: cueOpacity }}
                className="hidden font-mono text-[0.6rem] uppercase tracking-[0.24em] text-steel-400/70 sm:inline"
              >
                Scroll — the arm follows
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
