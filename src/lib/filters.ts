import type { BodyType, Fuel, Transmission, Vehicle, Brand } from '../data/vehicles'

export const budgetBands = [
  { id: 'u3', label: 'Under ₹3 lakh', min: 0, max: 300000 },
  { id: '3-5', label: '₹3–5 lakh', min: 300000, max: 500000 },
  { id: '5-8', label: '₹5–8 lakh', min: 500000, max: 800000 },
  { id: '8-12', label: '₹8–12 lakh', min: 800000, max: 1200000 },
  { id: 'a12', label: 'Above ₹12 lakh', min: 1200000, max: Infinity },
] as const

export type BudgetId = (typeof budgetBands)[number]['id']

export interface Filters {
  brands: Brand[]
  budgets: BudgetId[]
  fuels: Fuel[]
  transmissions: Transmission[]
  bodies: BodyType[]
}

export const emptyFilters: Filters = {
  brands: [],
  budgets: [],
  fuels: [],
  transmissions: [],
  bodies: [],
}

export const fuelOptions: Fuel[] = ['Petrol', 'Diesel', 'Electric', 'CNG']
export const transmissionOptions: Transmission[] = ['Manual', 'Automatic']
export const bodyOptions: BodyType[] = ['Hatchback', 'Sedan', 'SUV', 'MUV']

export const activeFilterCount = (f: Filters) =>
  f.brands.length + f.budgets.length + f.fuels.length + f.transmissions.length + f.bodies.length

const inBudget = (price: number, ids: BudgetId[]) =>
  ids.some((id) => {
    const b = budgetBands.find((x) => x.id === id)!
    return price >= b.min && price < b.max
  })

/** OR within a group, AND across groups. */
export function applyFilters(list: Vehicle[], f: Filters): Vehicle[] {
  return list.filter(
    (v) =>
      (!f.brands.length || f.brands.includes(v.make)) &&
      (!f.budgets.length || inBudget(v.price, f.budgets)) &&
      (!f.fuels.length || f.fuels.includes(v.fuel)) &&
      (!f.transmissions.length || f.transmissions.includes(v.transmission)) &&
      (!f.bodies.length || f.bodies.includes(v.body)),
  )
}

export function toggle<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]
}
