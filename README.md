# HYDRAMECH — Hydraulics and Industrial Supplies

Animated marketing site for HYDRAMECH, a hydraulics and industrial supplies company in
Al Tubaishi, Dammam, Eastern Province, KSA. React + TypeScript + Tailwind CSS v4, with
Framer Motion driving the animation work.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production bundle into dist/
npm run preview  # serve the built bundle
npm run lint     # typecheck only
```

## Stack

| Piece      | Choice                                        |
| ---------- | --------------------------------------------- |
| Build      | Vite 6                                        |
| Language   | TypeScript 5.7, `strict` + `exactOptionalPropertyTypes` |
| Styling    | Tailwind CSS v4 via `@tailwindcss/vite` (CSS-first `@theme`, no `tailwind.config.js`) |
| Animation  | Framer Motion 11                              |

## Layout

```
src/
  data/site.ts            All copy, products, services, industries, contact — edit here first
  types/                  Shared interfaces
  hooks/                  useCountUp, useMagnetic, useReducedMotion
  components/
    graphics/
      armPose.ts          Kinematics — the single source of truth for the machine
      ExcavatorRig.tsx    Picks the renderer: drawn machine or photo cut-outs
      ExcavatorArm.tsx    Drawn renderer (default)
      ExcavatorPhoto.tsx  Photo-cutout renderer
      rigPhoto.ts         Photo layer config — start here to use real photography
      CylinderCutaway.tsx Animated cylinder cutaway
      geometry.ts         Vector helpers
    icons/                Inline stroke icons
    layout/               Navbar, Footer
    sections/             One file per page section
    ui/                   Reveal, SplitText, Marquee, TiltCard, Button, Cursor
public/brand/             Logo variants derived from the supplied artwork
public/rig/               (you add) photo cut-outs, if you use photo mode
```

Sections render in order from `App.tsx`: Hero → TrustBar → Products → Stats → Services →
Industries → Why → Contact.

## The animation work

**Scroll-driven excavator — this is the hero.** `sections/Hero.tsx` is a 340vh track driving
one pinned frame. Scroll progress is smoothed through a spring, then a single `progress`
number (0–1) poses the whole machine. Nothing is keyframed: boom, dipper and bucket angles
interpolate, and every joint, ram pivot and bucket vertex is derived from those angles in
`graphics/armPose.ts`.

The copy column crossfades with the motion — the marketing headline holds the frame at the
top, then hands over to three ram beats keyed to how far the arm has swung.

Rams are drawn from their two pivot points: the barrel holds a fixed length and the chrome
rod covers the remainder, so extension falls out of the geometry rather than being animated
separately.

The `LUGS` constants in `armPose.ts` are load-bearing, not decorative. A ram lug placed too
close to its joint leaves the ram at a near-constant length while the arm swings, which reads
as a frozen, broken cylinder. Those values were solved so each ram travels 18–28% of its
extended length. **If you move a lug, re-check the swing** — tall standoffs on the rod eyes are
what real arm and bucket linkages use, and they are what make the motion legible.

## Using real photography instead of the drawn machine

The drawn machine is the default, not a limitation of the animation. The rig can articulate
real photographs — but it needs them as **four cut-out layers**, not one image. Three joints
have to rotate independently, and a single flat photo physically cannot do that.

Supply `public/rig/body.png`, `boom.png`, `dipper.png` and `bucket.png` as transparent PNGs of
one machine, fill in `graphics/rigPhoto.ts` with each layer's two pin positions in image
pixels, and `ExcavatorRig` switches over automatically. Scale and rest angle are derived from
those pins, so the machine can be photographed in any pose. Full instructions — what to shoot,
where to cut, how to measure — are in the header comment of `rigPhoto.ts`.

Use photography you own or have licensed. Manufacturer press images are not free to use on a
commercial site, so photograph a machine on your own yard or buy a stock licence.

**Cylinder cutaway (`graphics/CylinderCutaway.tsx`).** A double-acting cylinder on a loop. One
spring drives the piston; the pressurised volume, the flow dashes at whichever port is live,
and the pressure readout are all derived from it via `useTransform`.

Elsewhere: word-by-word masked headings (`SplitText`), viewport reveals with stagger
(`Reveal`), pointer tilt with a tracking glare (`TiltCard`), magnetic buttons, CSS marquees,
count-ups on first view, and a trailing cursor ring.

## Motion accessibility

`prefers-reduced-motion` is honoured in two layers: a global CSS block collapses durations,
and `useReducedMotion()` lets components opt out structurally — count-ups jump to their final
value, the cylinder parks mid-stroke, tilt and magnetism switch off, and the cursor ring never
mounts. The scroll-driven excavator still tracks scroll, since that is direct manipulation
rather than autonomous motion.

## Content

**All copy, specifications and contact details in `src/data/site.ts` come from HYDRAMECH's own
product, service and contact sheets.** Nothing in there is estimated. Please keep it that way:
if a figure is not on the sheet, leave it out rather than filling the gap with a plausible
number. The earlier draft of this site carried invented statistics, certifications and
testimonials, and all of it has been removed.

Specifically **not** present, because no source material supports them: certifications
(ISO, CE, etc.), warranty terms, delivery or turnaround times, customer testimonials, staff
numbers, and any figure describing volume of work completed. Add them only from real records.

**The contact form does not submit anywhere.** `sections/Contact.tsx` validates input and then
fakes a delay before showing the success state. Wire the marked `setTimeout` to a real endpoint
or mail service before launch — until then the form silently drops every enquiry.

## Branding

`public/brand/` holds two wordmark variants extracted from the supplied logo artwork —
`hydramech-wordmark.png` (navbar) and `hydramech-lockup.png` (footer, with strapline). Both were
recoloured for the dark theme: white background made transparent, charcoal ink lifted to
near-white, gold preserved. `--color-amber-brand` is `#e9b33d`, sampled from the logo.

`components/BrandMark.tsx` is the gold-plate icon with the H/M monogram and hydraulic pin. It is
a **reconstruction drawn to match** the supplied logo, not a trace of it — only the wordmark was
provided as a file. It is close but not pixel-exact. To use the real artwork, save the icon as
`public/brand/hydramech-icon.png` (square, transparent) and follow the swap instructions in the
`BrandMark.tsx` header comment; the favicon in `index.html` carries the same shape and needs the
same treatment.

The original supplied wordmark artwork is still at `src/image.png`. Nothing imports it and it is
not bundled — keep it as the source of truth or delete it.
