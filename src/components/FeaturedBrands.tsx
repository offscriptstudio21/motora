import { ArrowUpRight } from 'lucide-react'
import { brandList, brandDisplayName, vehicles, type Brand } from '../data/vehicles'
import Reveal from './Reveal'

interface Props {
  onSelect: (b: Brand) => void
}

export default function FeaturedBrands({ onSelect }: Props) {
  return (
    <section id="brands" className="border-t border-line bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="display text-[clamp(2.4rem,6vw,5.4rem)]">
            Explore
            <br />
            by brand.
          </h2>
          <p className="max-w-xs text-body">Choose a manufacturer to filter the cars available above.</p>
        </Reveal>

        <ul className="mt-12 grid border-t border-ink lg:grid-cols-2 lg:gap-x-16">
          {brandList.map((b, i) => {
            const count = vehicles.filter((v) => v.make === b).length
            return (
              <li key={b} className="min-w-0 border-b border-line">
                <button
                  type="button"
                  onClick={() => onSelect(b)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left md:py-6"
                  aria-label={`${brandDisplayName[b]}, ${count} ${count === 1 ? 'car' : 'cars'} available. Filter cars`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="tabular w-6 font-display text-sm font-bold text-body">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display text-3xl font-extrabold uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-2 md:text-4xl">
                      {brandDisplayName[b]}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="hidden text-xs font-semibold uppercase tracking-wider text-body sm:inline">
                      {count > 0 ? `${count} in stock` : 'Ask us'}
                    </span>
                    <span className="grid h-10 w-10 place-items-center border border-ink transition-colors group-hover:border-accent group-hover:bg-accent">
                      <ArrowUpRight size={18} aria-hidden />
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
