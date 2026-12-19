import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MapPin, Mail, Phone, Clock, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react'
import { vehicles, vehicleName } from '../data/vehicles'
import { budgetBands } from '../lib/filters'
import { siteConfig, whatsappLink } from '../config'
import Reveal from './Reveal'

interface Props {
  presetVehicleId: string
  presetNonce: number
}

interface Values {
  name: string
  phone: string
  email: string
  vehicle: string
  budget: string
  message: string
}
type Errors = Partial<Record<keyof Values, string>>

const blank: Values = { name: '', phone: '', email: '', vehicle: '', budget: '', message: '' }

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  const digits = v.phone.replace(/[\s\-()]/g, '').replace(/^(\+91|91|0)/, '')
  if (!digits) e.phone = 'Please enter your phone number.'
  else if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit mobile number.'
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.message.length > 500) e.message = 'Please keep your message under 500 characters.'
  return e
}

const field =
  'mt-2 block min-h-12 w-full border bg-white px-4 text-base outline-none transition-colors focus:border-ink focus:ring-2 focus:ring-accent'

function Placeholder({ children, href }: { children: string; href?: string }) {
  return href ? (
    <a href={href} className="underline underline-offset-4 hover:text-accent-deep">
      {children}
    </a>
  ) : (
    <span className="text-body italic">{children}</span>
  )
}

export default function Contact({ presetVehicleId, presetNonce }: Props) {
  const [values, setValues] = useState<Values>(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [sent, setSent] = useState<Values | null>(null)

  // Sync a newly requested vehicle into the form (adjusting state during render, not in an effect)
  const [seenNonce, setSeenNonce] = useState(presetNonce)
  if (presetNonce !== seenNonce) {
    setSeenNonce(presetNonce)
    if (presetVehicleId) setValues((v) => ({ ...v, vehicle: presetVehicleId }))
    setSent(null)
  }

  const set = (k: keyof Values, val: string) => {
    const next = { ...values, [k]: val }
    setValues(next)
    if (touched[k] || errors[k]) setErrors(validate(next))
  }
  const blur = (k: keyof Values) => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate(values)
    setErrors(e)
    setTouched({ name: true, phone: true, email: true, message: true })
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus()
      return
    }
    setSent(values)
  }

  const show = (k: keyof Values) => (touched[k] || sent === null) && errors[k]

  const chosen = vehicles.find((x) => x.id === sent?.vehicle)
  const waText = sent
    ? `Hi MOTORA, I'm ${sent.name.trim()}. ${
        chosen ? `I'm interested in the ${chosen.year} ${vehicleName(chosen)}.` : "I'm looking for a pre-owned car."
      }${sent.budget ? ` Budget: ${sent.budget}.` : ''}${sent.message.trim() ? ` ${sent.message.trim()}` : ''} My number: ${sent.phone.trim()}.`
    : ''

  const err = (k: keyof Values) =>
    show(k) ? (
      <p id={`e-${k}`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700">
        <AlertCircle size={15} aria-hidden /> {errors[k]}
      </p>
    ) : null

  const ariaFor = (k: keyof Values) => ({
    'aria-invalid': show(k) ? true : undefined,
    'aria-describedby': show(k) ? `e-${k}` : undefined,
  })

  return (
    <section id="contact" className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-4 text-accent-deep">Contact & enquiry</p>
          <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)]">
            Let’s find your
            <br />
            next car.
          </h2>

          <ul className="mt-10 space-y-6 border-t border-ink pt-8">
            <li className="flex gap-4">
              <MapPin size={20} className="mt-0.5 shrink-0" aria-hidden />
              <div>
                <p className="eyebrow text-body">Showroom</p>
                <p className="mt-1">
                  {siteConfig.address ? siteConfig.address : <Placeholder>Dealership address</Placeholder>}
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <Phone size={20} className="mt-0.5 shrink-0" aria-hidden />
              <div>
                <p className="eyebrow text-body">Phone</p>
                <p className="mt-1">
                  {siteConfig.phone ? (
                    <Placeholder href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</Placeholder>
                  ) : (
                    <Placeholder>Business phone</Placeholder>
                  )}
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail size={20} className="mt-0.5 shrink-0" aria-hidden />
              <div>
                <p className="eyebrow text-body">Email</p>
                <p className="mt-1">
                  {siteConfig.email ? (
                    <Placeholder href={`mailto:${siteConfig.email}`}>{siteConfig.email}</Placeholder>
                  ) : (
                    <Placeholder>Business email</Placeholder>
                  )}
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock size={20} className="mt-0.5 shrink-0" aria-hidden />
              <div>
                <p className="eyebrow text-body">Working hours</p>
                <p className="mt-1">{siteConfig.hours ? siteConfig.hours : <Placeholder>Working hours</Placeholder>}</p>
              </div>
            </li>
          </ul>

          <div className="mt-10 aspect-[16/10] w-full overflow-hidden border border-line bg-[#ecebe7]">
            {siteConfig.mapEmbedUrl ? (
              <iframe
                title="MOTORA showroom location"
                src={siteConfig.mapEmbedUrl}
                loading="lazy"
                className="h-full w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="grid h-full place-items-center text-center">
                <div>
                  <MapPin className="mx-auto text-body" aria-hidden />
                  <p className="mt-2 text-sm italic text-body">Google Maps location appears here</p>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="border border-line bg-white p-6 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="py-6"
                >
                  <CheckCircle2 size={40} className="text-accent-deep" aria-hidden />
                  <h3 className="display mt-5 text-3xl">Enquiry ready, {sent.name.trim().split(' ')[0]}.</h3>
                  <p className="mt-4 max-w-lg leading-relaxed text-body">
                    This is a demonstration site, so your enquiry has <strong className="text-ink">not</strong> been
                    delivered to any dealership. On a live MOTORA site, the button below sends your details straight to
                    the team on WhatsApp.
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappLink(waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-6 text-sm font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper"
                    >
                      <MessageCircle size={18} aria-hidden /> Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(null)
                        setValues(blank)
                        setTouched({})
                        setErrors({})
                      }}
                      className="min-h-12 border border-ink px-6 text-sm font-bold uppercase tracking-wider hover:bg-ink hover:text-paper"
                    >
                      New enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  noValidate
                  aria-label="Vehicle enquiry"
                >
                  <p className="mb-7 text-sm text-body">
                    Fields marked <span className="font-bold text-accent-deep">*</span> are required.
                  </p>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="f-name" className="text-sm font-semibold">
                        Full name <span className="text-accent-deep" aria-hidden>*</span>
                      </label>
                      <input
                        id="f-name"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => set('name', e.target.value)}
                        onBlur={() => blur('name')}
                        className={`${field} ${show('name') ? 'border-red-600' : 'border-line'}`}
                        {...ariaFor('name')}
                      />
                      {err("name")}
                    </div>
                    <div>
                      <label htmlFor="f-phone" className="text-sm font-semibold">
                        Phone number <span className="text-accent-deep" aria-hidden>*</span>
                      </label>
                      <input
                        id="f-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={values.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        onBlur={() => blur('phone')}
                        className={`${field} ${show('phone') ? 'border-red-600' : 'border-line'}`}
                        {...ariaFor('phone')}
                      />
                      {err("phone")}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="f-email" className="text-sm font-semibold">
                        Email address
                      </label>
                      <input
                        id="f-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => set('email', e.target.value)}
                        onBlur={() => blur('email')}
                        className={`${field} ${show('email') ? 'border-red-600' : 'border-line'}`}
                        {...ariaFor('email')}
                      />
                      {err("email")}
                    </div>
                    <div>
                      <label htmlFor="f-vehicle" className="text-sm font-semibold">
                        Preferred vehicle
                      </label>
                      <select
                        id="f-vehicle"
                        value={values.vehicle}
                        onChange={(e) => set('vehicle', e.target.value)}
                        className={`${field} border-line`}
                      >
                        <option value="">Not sure yet</option>
                        {vehicles.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.year} {vehicleName(v)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="f-budget" className="text-sm font-semibold">
                        Budget range
                      </label>
                      <select
                        id="f-budget"
                        value={values.budget}
                        onChange={(e) => set('budget', e.target.value)}
                        className={`${field} border-line`}
                      >
                        <option value="">Select a range</option>
                        {budgetBands.map((b) => (
                          <option key={b.id} value={b.label}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="f-message" className="text-sm font-semibold">
                        Message
                      </label>
                      <textarea
                        id="f-message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => set('message', e.target.value)}
                        onBlur={() => blur('message')}
                        className={`${field} py-3 ${show('message') ? 'border-red-600' : 'border-line'}`}
                        {...ariaFor('message')}
                      />
                      <div className="flex justify-between">
                        {err("message")}
                        <p className="tabular ml-auto mt-1.5 text-xs text-body">{values.message.length}/500</p>
                      </div>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-8 inline-flex min-h-14 w-full items-center justify-center bg-ink px-8 text-sm font-bold uppercase tracking-wider text-paper transition-colors hover:bg-accent hover:text-ink sm:w-auto"
                  >
                    Send enquiry
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
