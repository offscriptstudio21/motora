import type { ReactNode } from 'react'
import {
  type Filters,
  type BudgetId,
  budgetBands,
  fuelOptions,
  transmissionOptions,
  bodyOptions,
  toggle,
  activeFilterCount,
} from '../lib/filters'
import { brandList, brandDisplayName, vehicles, type Vehicle } from '../data/vehicles'
import { applyFilters } from '../lib/filters'

interface Props {
  filters: Filters
  onChange: (f: Filters) => void
  onClear: () => void
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line py-5 first:border-t-0 first:pt-0">
      <legend className="eyebrow float-left mb-3 w-full text-ink">{title}</legend>
      <div className="clear-both flex flex-wrap gap-2">{children}</div>
    </fieldset>
  )
}

function Chip({
  label,
  count,
  on,
  onClick,
}: {
  label: string
  count: number
  on: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex min-h-10 items-center gap-2 border px-3.5 text-sm font-medium transition-colors ${
        on
          ? 'border-ink bg-ink text-paper'
          : count === 0
            ? 'border-line bg-transparent text-body hover:border-ink'
            : 'border-line bg-white hover:border-ink'
      }`}
    >
      {label}
      <span className={`tabular text-xs ${on ? 'text-accent' : 'text-body'}`}>{count}</span>
    </button>
  )
}

/** Count of vehicles that would match if this one option were toggled on in its own group. */
function countWith(filters: Filters, patch: Partial<Filters>, list: Vehicle[]) {
  return applyFilters(list, { ...filters, ...patch }).length
}

export default function VehicleFilters({ filters: f, onChange, onClear }: Props) {
  const n = activeFilterCount(f)
  const set = (patch: Partial<Filters>) => onChange({ ...f, ...patch })

  return (
    <div>
      <div className="mb-5 flex items-center justify-between lg:mb-6">
        <h3 className="font-display text-lg font-extrabold uppercase tracking-tight">Filters</h3>
        <button
          type="button"
          onClick={onClear}
          disabled={n === 0}
          className="text-sm font-semibold underline underline-offset-4 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-40"
        >
          Clear all{n > 0 ? ` (${n})` : ''}
        </button>
      </div>

      <Group title="Brand">
        {brandList.map((b) => (
          <Chip
            key={b}
            label={brandDisplayName[b]}
            on={f.brands.includes(b)}
            count={countWith(f, { brands: [b] }, vehicles)}
            onClick={() => set({ brands: toggle(f.brands, b) })}
          />
        ))}
      </Group>

      <Group title="Budget">
        {budgetBands.map((b) => (
          <Chip
            key={b.id}
            label={b.label}
            on={f.budgets.includes(b.id as BudgetId)}
            count={countWith(f, { budgets: [b.id] }, vehicles)}
            onClick={() => set({ budgets: toggle(f.budgets, b.id as BudgetId) })}
          />
        ))}
      </Group>

      <Group title="Fuel">
        {fuelOptions.map((o) => (
          <Chip
            key={o}
            label={o}
            on={f.fuels.includes(o)}
            count={countWith(f, { fuels: [o] }, vehicles)}
            onClick={() => set({ fuels: toggle(f.fuels, o) })}
          />
        ))}
      </Group>

      <Group title="Transmission">
        {transmissionOptions.map((o) => (
          <Chip
            key={o}
            label={o}
            on={f.transmissions.includes(o)}
            count={countWith(f, { transmissions: [o] }, vehicles)}
            onClick={() => set({ transmissions: toggle(f.transmissions, o) })}
          />
        ))}
      </Group>

      <Group title="Body type">
        {bodyOptions.map((o) => (
          <Chip
            key={o}
            label={o}
            on={f.bodies.includes(o)}
            count={countWith(f, { bodies: [o] }, vehicles)}
            onClick={() => set({ bodies: toggle(f.bodies, o) })}
          />
        ))}
      </Group>
    </div>
  )
}
