import Reveal from './Reveal'

const steps = [
  { n: '01', t: 'Explore', d: 'Browse the available pre-owned vehicles.' },
  { n: '02', t: 'Connect', d: 'Contact the dealership about your preferred vehicle.' },
  { n: '03', t: 'Drive', d: 'Visit the showroom, review the vehicle and complete your purchase.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4 text-accent-deep">How it works</p>
          <h2 className="display text-[clamp(2.4rem,6vw,5.4rem)]">Three steps to the road.</h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-0">
          {/* timeline rail: horizontal on md+, vertical on mobile */}
          <span aria-hidden className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-ink md:left-0 md:top-[19px] md:h-px md:w-full" />
          {steps.map((s, i) => (
            <li key={s.n} className="relative pl-14 md:pl-0 md:pr-10">
              <Reveal delay={i * 0.12}>
                <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center bg-ink font-display text-sm font-extrabold text-accent md:relative">
                  {s.n}
                </span>
                <h3 className="display mt-0 text-3xl md:mt-8 md:text-4xl">{s.t}</h3>
                <p className="mt-3 max-w-xs text-body">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
