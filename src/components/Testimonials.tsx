import Reveal from './Reveal'

/** Sample content for demonstration only — replace with genuine customer feedback before going live. */
const items = [
  {
    q: 'I could see the year, the kilometres and the price before I ever called. It made the whole conversation easier and a lot less stressful.',
    n: 'Sample customer A.',
    c: 'Hatchback buyer',
  },
  {
    q: 'The team helped me narrow down a few options that fit my budget, and I knew exactly what to ask when I visited.',
    n: 'Sample customer B.',
    c: 'Sedan buyer',
  },
  {
    q: 'Enquiring was simple, and the details on the listing matched what I found at the showroom.',
    n: 'Sample customer C.',
    c: 'SUV buyer',
  },
]

export default function Testimonials() {
  const [lead, ...rest] = items
  return (
    <section id="testimonials" className="border-t border-line bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="display text-[clamp(2.4rem,6vw,5.4rem)]">
            What buyers
            <br />
            could say.
          </h2>
          <p className="max-w-xs border border-accent-deep/40 bg-accent/10 px-3 py-2 text-xs font-semibold text-ink">
            Sample testimonials for demonstration only. To be replaced with genuine customer feedback before launch.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px bg-line lg:grid-cols-12">
          <Reveal className="bg-white lg:col-span-7">
            <figure className="flex h-full flex-col justify-between gap-12 p-7 md:p-12">
              <span aria-hidden className="font-display text-8xl font-extrabold leading-none text-accent">“</span>
              <blockquote className="-mt-10 font-display text-2xl font-bold leading-snug md:text-4xl">
                {lead.q}
              </blockquote>
              <figcaption className="flex items-center gap-3 text-sm">
                <span className="bg-ink px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-paper">Sample</span>
                <span className="font-semibold">{lead.n}</span>
                <span className="text-body">· {lead.c}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid gap-px lg:col-span-5">
            {rest.map((t, i) => (
              <Reveal key={t.n} delay={0.1 * (i + 1)} className="bg-white">
                <figure className="flex h-full flex-col justify-between gap-8 p-7 md:p-10">
                  <blockquote className="text-lg leading-relaxed">“{t.q}”</blockquote>
                  <figcaption className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="bg-ink px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-paper">Sample</span>
                    <span className="font-semibold">{t.n}</span>
                    <span className="text-body">· {t.c}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
