import { COMPANY, NAV_LINKS, PRODUCTS, SERVICES } from '@/data/site'
import { Marquee } from '@/components/ui/Marquee'

const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-steel-400/10 bg-pit-950">
      <Marquee speed={44} className="border-b border-steel-400/10 py-6" pauseOnHover={false}>
        <span className="px-8 font-display text-[clamp(3rem,9vw,7rem)] font-bold uppercase leading-none text-outline">
          Pumps · Valves · Cylinders · Hose · Power Units ·
        </span>
      </Marquee>

      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img
              src="/brand/logo.png"
              alt={`${COMPANY.name} — ${COMPANY.strapline}`}
              className="h-12 w-auto object-contain"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-steel-400">
              A complete range of hydraulic components and industrial supplies, with on-site
              service across Dammam and the Eastern Province.
            </p>

            <div className="mt-6 space-y-1">
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone}
                  href={tel(phone)}
                  dir="ltr"
                  className="block font-display text-2xl font-bold uppercase text-white transition-colors hover:text-amber-brand"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>

          <FooterColumn
            title="Products"
            items={PRODUCTS.map((p) => ({ label: p.name, href: '#products' }))}
          />
          <FooterColumn
            title="Services"
            items={SERVICES.map((s) => ({ label: s.name, href: '#services' }))}
          />

          <div>
            <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-amber-brand">
              Find us
            </h4>
            <address className="mt-5 text-sm not-italic leading-relaxed text-steel-400">
              {COMPANY.address}
            </address>
            <div className="mt-4 space-y-1.5">
              {COMPANY.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="block text-sm text-steel-300 underline decoration-steel-400/30 underline-offset-4 transition-colors hover:text-amber-hot"
                >
                  {email}
                </a>
              ))}
            </div>

            <nav className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-steel-400 transition-colors hover:text-amber-hot"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-steel-400/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs leading-relaxed text-steel-400/80">
            © {year} {COMPANY.legal}. All rights reserved.
          </p>
          <div className="flex shrink-0 gap-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-steel-400">
            <a href="#top" className="transition-colors hover:text-amber-hot">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  items,
}: {
  title: string
  items: { label: string; href: string }[]
}) {
  return (
    <div>
      <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-amber-brand">
        {title}
      </h4>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="group inline-flex items-center gap-2 text-sm text-steel-400 transition-colors hover:text-white"
            >
              <span className="h-px w-0 bg-amber-brand transition-all duration-300 group-hover:w-4" />
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
