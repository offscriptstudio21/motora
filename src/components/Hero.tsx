import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

const line = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: 0, transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease } }),
}

export default function Hero() {
  return (
    <section id="home" className="on-ink relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 pt-12 md:px-10 md:pt-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="eyebrow mb-6 flex items-center gap-3 text-accent"
        >
          <span className="h-px w-10 bg-accent" /> Pre-owned cars · Find Your Next Drive
        </motion.p>

        <h1 className="display relative z-10 text-[clamp(2.6rem,6.4vw,6rem)] [font-stretch:100%]">
          {['Your next car.', 'Your better journey.'].map((t, i) => (
            <span key={t} className="block overflow-hidden pb-[0.06em]">
              <motion.span custom={i} variants={line} initial="hidden" animate="show" className={`block ${i === 1 ? 'text-accent' : ''}`}>
                {t}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="relative mt-8 grid items-end gap-10 lg:mt-0 lg:grid-cols-12">
          <div className="relative z-10 pb-4 lg:col-span-4 lg:pb-16">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7, ease }}
              className="max-w-md text-base leading-relaxed text-paper/75 md:text-lg"
            >
              Discover carefully selected pre-owned cars that bring together quality, comfort and value. Find the right
              vehicle for your next journey.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.7, ease }}
              className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start"
            >
              <a
                href="#cars"
                className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-ink transition-colors hover:bg-paper"
              >
                Explore Available Cars
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center whitespace-nowrap border border-paper/40 px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* The car is the hero: large, bleeding off the right edge, tucked under the headline */}
          <motion.div
            initial={{ opacity: 0, x: 90 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
            className="relative -mx-5 overflow-hidden lg:col-span-8 lg:-mr-10 xl:-mr-[8vw]"
          >
            <img
              src={`${import.meta.env.BASE_URL}cars/kia-seltos-xline.jpg`}
              alt="Kia Seltos X-Line SUV in matte grey"
              loading="eager"
              decoding="async"
              className="aspect-[16/9] w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink/40" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />
          </motion.div>
        </div>
      </div>

      {/* Brand values strip */}
      <div className="relative z-10 border-t border-paper/15">
        <ul className="mx-auto grid max-w-[1400px] grid-cols-1 px-5 md:grid-cols-3 md:px-10">
          {['Quality-focused selection', 'Transparent vehicle details', 'Personal customer assistance'].map((t, i) => (
            <li
              key={t}
              className="flex items-center gap-4 border-b border-paper/10 py-5 text-xs font-semibold uppercase tracking-[0.16em] last:border-0 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
            >
              <span className="font-display text-accent">0{i + 1}</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
