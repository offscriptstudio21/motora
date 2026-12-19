import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function CtaBanner() {
  return (
    <section className="on-ink relative overflow-hidden bg-ink text-paper">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-40 md:w-[70%] md:opacity-100">
        <img
          src="/cars/honda-city-2020.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2.6rem,7vw,6.4rem)]">
            Your next journey <span className="text-accent">starts here.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-paper/75">
            Found a vehicle that matches your expectations? Let’s help you take the next step.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cars"
              className="group inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-7 text-sm font-bold uppercase tracking-wider text-ink hover:bg-paper"
            >
              Browse Available Cars
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center border border-paper/50 px-7 text-sm font-bold uppercase tracking-wider hover:border-paper hover:bg-paper hover:text-ink"
            >
              Contact MOTORA
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
