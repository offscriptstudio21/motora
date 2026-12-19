import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { X, ChevronLeft, ChevronRight, MessageCircle, MessageSquare, Check } from 'lucide-react'
import type { Vehicle } from '../data/vehicles'
import { vehicleName } from '../data/vehicles'
import { formatKm, formatPrice } from '../lib/format'
import { whatsappLink } from '../config'
import VehiclePhoto, { galleryCount, galleryViews } from './VehiclePhoto'

interface Props {
  vehicle: Vehicle
  onClose: () => void
  onEnquire: (v: Vehicle) => void
}

export default function VehicleDetails({ vehicle: v, onClose, onEnquire }: Props) {
  const [i, setI] = useState(0)
  const total = galleryCount(v)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const name = vehicleName(v)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    const prevFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose()
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % total)
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + total) % total)
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [onClose, total])

  const specs: [string, string][] = [
    ['Manufacturing year', String(v.year)],
    ['Kilometres driven', formatKm(v.km)],
    ['Fuel type', v.fuel],
    ['Transmission', v.transmission],
    ['Ownership', v.owner],
    ['Body type', v.body],
    ['Colour', v.colorName],
    ['Engine', v.engine],
    ['Seating', `${v.seats} seats`],
    ['Registration', 'Details shared on enquiry'],
  ]

  const waMessage = `Hi MOTORA, I'm interested in the ${v.year} ${name} (${formatPrice(v.price)}). Is it still available?`

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6" role="dialog" aria-modal="true" aria-labelledby="vd-title">
      <motion.div
        className="absolute inset-0 bg-ink/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 grid max-h-[94vh] w-full max-w-6xl overflow-y-auto bg-paper lg:grid-cols-[1.25fr_1fr]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center bg-ink text-paper hover:bg-accent hover:text-ink"
        >
          <X size={20} />
        </button>

        {/* Gallery */}
        <div className="bg-[#ecebe7]">
         <div className="lg:sticky lg:top-0">
          <div className="relative">
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
              <VehiclePhoto vehicle={v} index={i} eager className="aspect-[4/3] w-full lg:aspect-[16/10]" />
            </motion.div>
            {total > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => setI((x) => (x - 1 + total) % total)}
                  className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-paper/90 hover:bg-accent"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setI((x) => (x + 1) % total)}
                  className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-paper/90 hover:bg-accent"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            {v.photos.length === 0 && (
              <span className="absolute bottom-3 left-3 bg-ink/80 px-2 py-1 text-[10px] uppercase tracking-widest text-paper">
                Illustrative render · {galleryViews[i]?.label}
              </span>
            )}
          </div>
          <div className="flex gap-2 p-3" role="tablist" aria-label="Gallery images">
            {Array.from({ length: total }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === i}
                aria-label={`Show image ${idx + 1}${v.photos.length === 0 ? `: ${galleryViews[idx]?.label}` : ''}`}
                onClick={() => setI(idx)}
                className={`w-24 overflow-hidden border-2 ${idx === i ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <VehiclePhoto vehicle={v} index={idx} className="aspect-[4/3] w-full" />
              </button>
            ))}
          </div>
         </div>
        </div>

        {/* Info */}
        <div className="p-6 md:p-9">
          <div className="flex flex-wrap items-center gap-2 pr-12">
            <p className="eyebrow text-body">{v.make}</p>
            {v.isNew && (
              <span className="bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">New arrival</span>
            )}
          </div>
          <h2 id="vd-title" className="display mt-2 text-[clamp(1.9rem,3.4vw,2.9rem)]">
            {v.model} <span className="text-body">{v.variant}</span>
          </h2>
          <p className="tabular mt-4 font-display text-4xl font-extrabold">{formatPrice(v.price)}</p>
          <p className="mt-1 text-xs text-body">Asking price · demonstration data</p>

          <p className="mt-6 leading-relaxed text-body">{v.description}</p>

          <dl className="mt-7 grid grid-cols-2 border-t border-line">
            {specs.map(([k, val]) => (
              <div key={k} className="border-b border-line py-3 pr-3 odd:border-r odd:pr-4 even:pl-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-body">{k}</dt>
                <dd className="tabular mt-0.5 text-sm font-semibold">{val}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {v.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm">
                <Check size={16} className="shrink-0 text-accent-deep" aria-hidden /> {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                onEnquire(v)
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-4 text-sm font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper"
            >
              <MessageSquare size={17} aria-hidden /> Enquire about this car
            </button>
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-ink px-4 text-sm font-bold uppercase tracking-wider hover:bg-ink hover:text-paper"
            >
              <MessageCircle size={17} aria-hidden /> WhatsApp enquiry
            </a>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-body">
            Registration, inspection and warranty details are not listed in this demonstration and would be provided
            by the dealership.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
