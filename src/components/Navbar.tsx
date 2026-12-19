import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'cars', label: 'Browse Cars' },
  { id: 'why', label: 'Why MOTORA' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[]
    const onScroll = () => {
      const y = window.scrollY + 120
      let current = links[0].id
      for (const el of els) if (el.offsetTop <= y) current = el.id
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = links[links.length - 1].id
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <a href="#home" aria-label="MOTORA home" onClick={() => setOpen(false)}>
          <Logo className="text-[1.65rem]" />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className="group relative py-2 text-sm font-medium text-ink"
              >
                {l.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-[2px] bg-accent transition-all duration-300 ${
                    active === l.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#cars"
            className="hidden items-center gap-1.5 bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-accent hover:text-ink sm:inline-flex"
          >
            Explore Cars <ArrowUpRight size={16} aria-hidden />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center border border-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full overflow-hidden border-t border-line bg-ink text-paper shadow-xl lg:hidden"
          >
            <ul className="px-5 py-4">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * i + 0.1 }}
                  className="border-b border-white/10 last:border-0"
                >
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      // Unmounting the menu cancels an in-flight smooth scroll, so collapse it first
                      // and scroll once its exit animation has finished.
                      e.preventDefault()
                      setOpen(false)
                      window.setTimeout(() => {
                        document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        history.replaceState(null, '', `#${l.id}`)
                      }, 420)
                    }}
                    aria-current={active === l.id ? 'true' : undefined}
                    className={`display flex min-h-14 items-center justify-between text-2xl ${
                      active === l.id ? 'text-accent' : ''
                    }`}
                  >
                    {l.label}
                    <ArrowUpRight size={20} aria-hidden />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
