import { useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { COMPANY, PRODUCTS, SERVICES } from '@/data/site'
import { Button } from '@/components/ui/Button'
import { SplitText } from '@/components/ui/SplitText'
import { ArrowIcon, CheckIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/icons'

interface FormState {
  name: string
  company: string
  email: string
  phone: string
  need: string
  detail: string
}

const EMPTY: FormState = { name: '', company: '', email: '', phone: '', need: '', detail: '' }

type Errors = Partial<Record<keyof FormState, string>>

function validate(values: FormState): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Tell us who to ask for'
  if (!values.email.trim()) errors.email = 'We need somewhere to send the quote'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'That address does not look right'
  return errors
}

const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`

export function Contact() {
  const [values, setValues] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // TODO: no backend wired up — point this at your endpoint or mail service.
    setStatus('sending')
    window.setTimeout(() => setStatus('sent'), 1100)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #e9b33d55, transparent 65%)' }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          {/* --- details ------------------------------------------------ */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-amber-brand" />
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-amber-brand">
                05 / Contact
              </span>
            </div>

            <h2 className="text-[clamp(2.4rem,6vw,4.6rem)] font-bold">
              <SplitText text="Tell us what" />
              <br />
              <span className="text-amber-brand">
                <SplitText text="you need." delay={0.12} />
              </span>
            </h2>

            <p className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-steel-400">
              Send the specification, the machine or just a photograph of the failed part. Our
              engineers will come back with the right component and a price.
            </p>

            <div className="mt-11 space-y-4">
              <DetailRow icon={<PhoneIcon className="h-5 w-5" />} label="Phone">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone}
                    href={tel(phone)}
                    dir="ltr"
                    className="block font-display text-2xl font-bold text-white transition-colors hover:text-amber-hot"
                  >
                    {phone}
                  </a>
                ))}
              </DetailRow>

              <DetailRow icon={<MailIcon className="h-5 w-5" />} label="Email">
                {COMPANY.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block text-sm text-steel-200 underline decoration-steel-400/30 underline-offset-4 transition-colors hover:text-amber-hot"
                  >
                    {email}
                  </a>
                ))}
              </DetailRow>

              <DetailRow icon={<PinIcon className="h-5 w-5" />} label="Location">
                <address className="text-sm not-italic leading-relaxed text-steel-200">
                  {COMPANY.address}
                </address>
              </DetailRow>
            </div>
          </div>

          {/* --- form ---------------------------------------------------- */}
          <div className="relative rounded-2xl border border-steel-400/12 bg-pit-850 p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[520px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-amber-brand text-pit-950"
                  >
                    <CheckIcon className="h-10 w-10" strokeWidth={2.2} />
                  </motion.span>
                  <h3 className="mt-8 text-3xl font-bold">Enquiry sent</h3>
                  <p className="mt-3 max-w-sm text-steel-400">
                    Thank you — one of our engineers will be in touch. If the machine is down right
                    now, call{' '}
                    <a
                      href={tel(COMPANY.phones[0]!)}
                      dir="ltr"
                      className="text-amber-brand underline underline-offset-4"
                    >
                      {COMPANY.phones[0]}
                    </a>{' '}
                    instead.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(EMPTY)
                      setStatus('idle')
                    }}
                    className="mt-8 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel-400 underline underline-offset-4 transition-colors hover:text-amber-hot"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Your name"
                      value={values.name}
                      onChange={(v) => set('name', v)}
                      {...(errors.name ? { error: errors.name } : {})}
                    />
                    <Field
                      label="Company"
                      value={values.company}
                      onChange={(v) => set('company', v)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Email"
                      type="email"
                      value={values.email}
                      onChange={(v) => set('email', v)}
                      {...(errors.email ? { error: errors.email } : {})}
                    />
                    <Field
                      label="Phone"
                      type="tel"
                      value={values.phone}
                      onChange={(v) => set('phone', v)}
                      placeholder="+966"
                    />
                  </div>

                  <div>
                    <FieldLabel>What do you need?</FieldLabel>
                    <select
                      value={values.need}
                      onChange={(e) => set('need', e.target.value)}
                      className="h-12 w-full rounded-xl border border-steel-400/15 bg-pit-800 px-4 text-sm text-white outline-none transition-colors focus:border-amber-brand/60"
                    >
                      <option value="">Not sure — please advise</option>
                      <optgroup label="Products">
                        {PRODUCTS.map((product) => (
                          <option key={product.id} value={product.name}>
                            {product.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Services">
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.name}>
                            {service.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <FieldLabel>Details</FieldLabel>
                    <textarea
                      value={values.detail}
                      onChange={(e) => set('detail', e.target.value)}
                      rows={5}
                      placeholder="Part number, machine, pressure and flow, or a description of the fault."
                      className="w-full resize-none rounded-xl border border-steel-400/15 bg-pit-800 px-4 py-3 text-sm text-white placeholder:text-steel-400/50 outline-none transition-colors focus:border-amber-brand/60"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <Button type="submit" size="lg" icon={<ArrowIcon className="h-4 w-4" />}>
                      {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                    </Button>
                    <p className="max-w-[16rem] text-xs leading-relaxed text-steel-400">
                      No obligation. We never pass your details on.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-steel-400/12 bg-pit-850/60 p-5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-steel-400/18 text-amber-brand">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-steel-400">{label}</p>
        <div className="mt-1.5 space-y-0.5">{children}</div>
      </div>
    </div>
  )
}

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <label className="mb-2 block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel-400">
      {children}
    </label>
  )
}

interface FieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: string
  error?: string
}

function Field({ label, value, onChange, placeholder, type = 'text', error }: FieldProps) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={`h-12 w-full rounded-xl border bg-pit-800 px-4 text-sm text-white placeholder:text-steel-400/50 outline-none transition-colors ${
          error ? 'border-ember/70' : 'border-steel-400/15 focus:border-amber-brand/60'
        }`}
      />
      <AnimatePresence>
        {error ? (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 font-mono text-[0.66rem] text-ember"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
