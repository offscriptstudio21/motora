import Logo from './Logo'

import { siteConfig } from '../config'
import { brandDisplayName, type Brand } from '../data/vehicles'

interface Props {
  onBrand: (b: Brand) => void
  onBody: (b: 'Hatchback' | 'Sedan' | 'SUV' | 'MUV') => void
}

const quick = [
  ['Home', '#home'],
  ['Browse Cars', '#cars'],
  ['Why MOTORA', '#why'],
  ['About', '#about'],
  ['Contact', '#contact'],
]
const bodies = ['Hatchback', 'Sedan', 'SUV', 'MUV'] as const
const popular: Brand[] = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Honda', 'Toyota', 'Kia']

type IconProps = { size?: number }
const Instagram = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)
const Facebook = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4C16.5 3.3 15.6 3.2 14.5 3.2c-2.4 0-4 1.4-4 4.1v2.5H7.8V13h2.7v8z" />
  </svg>
)
const Youtube = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" />
  </svg>
)

const social = [
  { k: 'instagram', label: 'Instagram', Icon: Instagram },
  { k: 'facebook', label: 'Facebook', Icon: Facebook },
  { k: 'youtube', label: 'YouTube', Icon: Youtube },
] as const


const YEAR = new Date().getFullYear()
const linkCls = 'text-sm text-paper/70 hover:text-accent'

export default function Footer({ onBrand, onBody }: Props) {
  return (
    <footer className="on-ink overflow-x-clip bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="paper" className="text-4xl" />
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">Find Your Next Drive</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/70">
              MOTORA is a modern pre-owned automobile dealership that helps customers discover suitable used cars
              through transparent vehicle information and a convenient enquiry experience.
            </p>
            <div className="mt-6 flex gap-2">
              {social.map(({ k, label, Icon }) => {
                const href = siteConfig.social[k]
                const cls = 'grid h-11 w-11 place-items-center border border-paper/30'
                return href ? (
                  <a key={k} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${cls} hover:border-accent hover:text-accent`}>
                    <Icon size={18} />
                  </a>
                ) : (
                  <span key={k} title={`${label} — link not set`} role="img" aria-label={`${label} (link not set)`} className={`${cls} text-paper/40`}>
                    <Icon size={18} />
                  </span>
                )
              })}
            </div>
          </div>

          <nav aria-label="Quick links" className="md:col-span-2">
            <p className="eyebrow mb-4 text-paper/50">Quick links</p>
            <ul className="space-y-3">
              {quick.map(([l, h]) => (
                <li key={h}>
                  <a href={h} className={linkCls}>{l}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="eyebrow mb-4 text-paper/50">Categories</p>
            <ul className="space-y-3">
              {bodies.map((b) => (
                <li key={b}>
                  <button type="button" onClick={() => onBody(b)} className={linkCls}>{b}s</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-4 text-paper/50">Popular brands</p>
            <ul className="space-y-3">
              {popular.map((b) => (
                <li key={b}>
                  <button type="button" onClick={() => onBrand(b)} className={linkCls}>{brandDisplayName[b]}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-4 text-paper/50">Contact</p>
            <ul className="space-y-3 text-sm text-paper/70">
              <li>{siteConfig.address || <span className="italic text-paper/50">Dealership address</span>}</li>
              <li>
                {siteConfig.phone ? (
                  <a className="hover:text-accent" href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a>
                ) : (
                  <span className="italic text-paper/50">Business phone</span>
                )}
              </li>
              <li>
                {siteConfig.email ? (
                  <a className="hover:text-accent" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                ) : (
                  <span className="italic text-paper/50">Business email</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="display mt-16 select-none text-center text-[clamp(4rem,19vw,17rem)] leading-[0.8] text-paper/[0.05]"
        >
          MOTORA
        </p>

        <div className="flex flex-col justify-between gap-2 border-t border-paper/15 py-6 text-xs text-paper/60 md:flex-row">
          <p>© {YEAR} MOTORA. All rights reserved.</p>
          <p>Demonstration website. All vehicles, prices and testimonials are fictional samples.</p>
        </div>
      </div>
    </footer>
  )
}
