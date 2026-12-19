import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SlidersHorizontal, X, SearchX } from 'lucide-react'
import { vehicles, brandDisplayName, type Vehicle } from '../data/vehicles'
import {
  type Filters,
  applyFilters,
  activeFilterCount,
  budgetBands,
  toggle,
} from '../lib/filters'
import VehicleCard from './VehicleCard'
import VehicleFilters from './VehicleFilters'
import Reveal from './Reveal'

interface Props {
  filters: Filters
  onFiltersChange: (f: Filters) => void
  onClear: () => void
  onDetails: (v: Vehicle) => void
  onEnquire: (v: Vehicle) => void
}

export default function VehicleInventory({ filters, onFiltersChange, onClear, onDetails, onEnquire }: Props) {
  const [sheet, setSheet] = useState(false)
  const results = useMemo(() => applyFilters(vehicles, filters), [filters])
  const n = activeFilterCount(filters)

  useEffect(() => {
    if (!sheet) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSheet(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [sheet])

  // Removable chips for what's currently applied
  const applied: { key: string; label: string; remove: () => void }[] = [
    ...filters.brands.map((b) => ({
      key: `b-${b}`,
      label: brandDisplayName[b],
      remove: () => onFiltersChange({ ...filters, brands: toggle(filters.brands, b) }),
    })),
    ...filters.budgets.map((id) => ({
      key: `bd-${id}`,
      label: budgetBands.find((x) => x.id === id)!.label,
      remove: () => onFiltersChange({ ...filters, budgets: toggle(filters.budgets, id) }),
    })),
    ...filters.fuels.map((x) => ({
      key: `f-${x}`,
      label: x,
      remove: () => onFiltersChange({ ...filters, fuels: toggle(filters.fuels, x) }),
    })),
    ...filters.transmissions.map((x) => ({
      key: `t-${x}`,
      label: x,
      remove: () => onFiltersChange({ ...filters, transmissions: toggle(filters.transmissions, x) }),
    })),
    ...filters.bodies.map((x) => ({
      key: `bt-${x}`,
      label: x,
      remove: () => onFiltersChange({ ...filters, bodies: toggle(filters.bodies, x) }),
    })),
  ]

  return (
    <section id="cars" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-4 text-accent-deep">Available now</p>
            <h2 className="display text-[clamp(2.4rem,6vw,5.4rem)]">
              Find the car
              <br />
              that moves you.
            </h2>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-body lg:col-span-4 lg:justify-self-end">
            Explore our collection of pre-owned vehicles and discover your next favourite drive.
          </p>
        </Reveal>

        <p className="mt-6 text-xs text-body">
          Demonstration inventory — all vehicles, prices and details shown are fictional.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-12">
          {/* Desktop filter rail */}
          <aside className="hidden lg:block" aria-label="Vehicle filters">
            <div className="sticky top-24">
              <VehicleFilters filters={filters} onChange={onFiltersChange} onClear={onClear} />
            </div>
          </aside>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <p className="text-sm font-semibold" role="status" aria-live="polite">
                <span className="tabular font-display text-2xl font-extrabold">{results.length}</span>{' '}
                {results.length === 1 ? 'vehicle' : 'vehicles'} {n > 0 ? 'match your filters' : 'available'}
              </p>
              <button
                type="button"
                onClick={() => setSheet(true)}
                className="inline-flex min-h-11 items-center gap-2 border border-ink px-4 text-sm font-bold lg:hidden"
              >
                <SlidersHorizontal size={16} aria-hidden />
                Filters{n > 0 ? ` (${n})` : ''}
              </button>
            </div>

            {applied.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Applied filters">
                {applied.map((a) => (
                  <li key={a.key}>
                    <button
                      type="button"
                      onClick={a.remove}
                      aria-label={`Remove filter ${a.label}`}
                      className="inline-flex min-h-9 items-center gap-1.5 bg-ink px-3 text-xs font-semibold text-paper hover:bg-accent hover:text-ink"
                    >
                      {a.label} <X size={13} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {results.length > 0 ? (
              <motion.div layout className="mt-8 grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {results.map((v, i) => (
                    <VehicleCard key={v.id} vehicle={v} index={i} onDetails={onDetails} onEnquire={onEnquire} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 border border-dashed border-ink/30 bg-white px-6 py-16 text-center"
              >
                <SearchX className="mx-auto text-body" size={36} aria-hidden />
                <h3 className="mt-4 font-display text-2xl font-extrabold">No cars match those filters</h3>
                <p className="mx-auto mt-2 max-w-md text-body">
                  Try removing a filter or two. If you are after something specific, tell us — we can help you find it.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={onClear}
                    className="min-h-12 bg-ink px-6 text-sm font-bold text-paper hover:bg-accent hover:text-ink"
                  >
                    Clear all filters
                  </button>
                  <a
                    href="#contact"
                    className="inline-flex min-h-12 items-center justify-center border border-ink px-6 text-sm font-bold hover:bg-ink hover:text-paper"
                  >
                    Ask us about a car
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {sheet && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter vehicles">
            <motion.div
              className="absolute inset-0 bg-ink/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheet(false)}
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col bg-paper"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <p className="font-display text-xl font-extrabold uppercase">Filter cars</p>
                <button
                  type="button"
                  onClick={() => setSheet(false)}
                  aria-label="Close filters"
                  className="grid h-11 w-11 place-items-center border border-ink"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="overflow-y-auto px-5 py-5">
                <VehicleFilters filters={filters} onChange={onFiltersChange} onClear={onClear} />
              </div>
              <div className="border-t border-line p-4">
                <button
                  type="button"
                  onClick={() => setSheet(false)}
                  className="min-h-12 w-full bg-accent text-sm font-bold uppercase tracking-wider text-ink"
                >
                  Show {results.length} {results.length === 1 ? 'car' : 'cars'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
