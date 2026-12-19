import { ScrollText, IndianRupee, LayoutGrid, Headset } from 'lucide-react'
import Reveal from './Reveal'

const blocks = [
  {
    icon: ScrollText,
    title: 'Detailed vehicle information',
    body: 'Explore vehicle specifications and important details before enquiring.',
    span: 'lg:col-span-7',
    big: true,
  },
  {
    icon: IndianRupee,
    title: 'Transparent pricing',
    body: 'Clear vehicle pricing and straightforward information.',
    span: 'lg:col-span-5',
  },
  {
    icon: LayoutGrid,
    title: 'Multiple choices',
    body: 'Explore different manufacturers, models and vehicle categories.',
    span: 'lg:col-span-5',
  },
  {
    icon: Headset,
    title: 'Customer assistance',
    body: 'Get help finding a car that suits your requirements.',
    span: 'lg:col-span-7',
    big: true,
  },
]

export default function WhyMotora() {
  return (
    <section id="why" className="on-ink bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4 text-accent">Why MOTORA</p>
          <h2 className="display text-[clamp(2.1rem,4.7vw,4.3rem)]">
            More than just a car.
            <br />
            <span className="text-accent">A better way to buy.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px bg-paper/15 lg:grid-cols-12">
          {blocks.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.07} className={`bg-ink ${b.span}`}>
              <div className={`flex h-full flex-col justify-between gap-12 p-7 md:p-10 ${b.big ? 'lg:min-h-[300px]' : 'lg:min-h-[260px]'}`}>
                <div className="flex items-start justify-between">
                  <b.icon size={30} strokeWidth={1.5} className="text-accent" aria-hidden />
                  <span className="font-display text-sm font-bold text-paper/40">0{i + 1}</span>
                </div>
                <div>
                  <h3 className={`display ${b.big ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'}`}>{b.title}</h3>
                  <p className="mt-3 max-w-sm text-paper/70">{b.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
