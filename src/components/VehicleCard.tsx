import { motion } from 'motion/react'
import { MessageSquare } from 'lucide-react'
import type { Vehicle } from '../data/vehicles'
import { formatKm, formatPrice } from '../lib/format'
import VehiclePhoto from './VehiclePhoto'

interface Props {
  vehicle: Vehicle
  index: number
  onDetails: (v: Vehicle) => void
  onEnquire: (v: Vehicle) => void
}

export default function VehicleCard({ vehicle: v, index, onDetails, onEnquire }: Props) {
  const specs: [string, string][] = [
    ['Year', String(v.year)],
    ['Driven', formatKm(v.km)],
    ['Fuel', v.fuel],
    ['Gearbox', v.transmission],
  ]

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col border border-line bg-white xl:[&:nth-child(3n+2)]:mt-10"
    >
      <button
        type="button"
        onClick={() => onDetails(v)}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block overflow-hidden bg-[#ecebe7] text-left"
      >
        <VehiclePhoto
          vehicle={v}
          index={0}
          className="aspect-[16/10] w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 flex gap-2">
          {v.isNew && (
            <span className="bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
              New arrival
            </span>
          )}
          <span className="bg-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-paper">
            {v.owner}
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow text-body">{v.make}</p>
        <h3 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight">
          {v.model} <span className="font-semibold text-body">{v.variant}</span>
        </h3>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-5">
          {specs.map(([k, val]) => (
            <div key={k}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-body">{k}</dt>
              <dd className="tabular mt-0.5 text-sm font-semibold">{val}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-body">Asking price</p>
            <p className="tabular font-display text-2xl font-extrabold">{formatPrice(v.price)}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onDetails(v)}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap border border-ink px-3 text-sm font-bold transition-colors hover:bg-ink hover:text-paper"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => onEnquire(v)}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 bg-accent px-3 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <MessageSquare size={16} aria-hidden /> Enquire
          </button>
        </div>
      </div>
    </motion.article>
  )
}
