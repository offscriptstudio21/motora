import { useId } from 'react'
import type { BodyType } from '../data/vehicles'

export type CarView = 'side' | 'wheel' | 'cabin'

interface Props {
  body: BodyType
  color: string
  view?: CarView
  /** 'light' studio for listings, 'dark' for hero */
  tone?: 'light' | 'dark'
  className?: string
  label: string
  /** skip the studio backdrop (hero / banners) */
  transparent?: boolean
}

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16)
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c + (amt >= 0 ? (255 - c) * amt : c * amt))))
  const r = f((n >> 16) & 255)
  const g = f((n >> 8) & 255)
  const b = f(n & 255)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

const shapes: Record<BodyType, { body: string; glass: string[]; wheelR: number; stretch: number }> = {
  Hatchback: {
    body: 'M68 258 L68 212 Q70 196 96 190 L190 176 Q215 120 290 108 L470 108 Q520 110 548 150 L610 178 Q700 188 726 206 Q738 214 738 258 Z',
    glass: [
      'M214 172 Q232 128 292 122 L372 122 L372 176 Z',
      'M388 122 L468 122 Q500 124 522 156 L526 176 L388 176 Z',
    ],
    wheelR: 40,
    stretch: 1.12,
  },
  Sedan: {
    body: 'M62 258 L62 216 Q64 202 92 198 L230 190 Q262 130 330 116 L470 116 Q520 118 552 160 L616 182 Q706 190 734 208 Q744 216 744 258 Z',
    glass: [
      'M252 184 Q276 136 334 128 L384 128 L384 186 Z',
      'M400 128 L468 128 Q500 130 524 164 L528 186 L400 186 Z',
    ],
    wheelR: 38,
    stretch: 1.05,
  },
  SUV: {
    body: 'M62 262 L62 190 Q64 170 88 164 L172 148 Q182 94 226 86 L500 88 Q540 92 562 130 L620 160 Q710 170 736 192 Q746 204 746 262 Z',
    glass: [
      'M204 150 Q214 108 256 100 L350 100 L350 152 Z',
      'M366 100 L494 100 Q520 104 538 134 L542 152 L366 152 Z',
    ],
    wheelR: 46,
    stretch: 1.34,
  },
  MUV: {
    body: 'M58 262 L58 196 Q60 176 84 172 L150 164 Q160 100 200 92 L520 92 Q556 96 574 134 L626 160 Q716 170 738 192 Q748 204 748 262 Z',
    glass: [
      'M176 160 Q182 108 208 102 L290 102 L290 158 Z',
      'M304 102 L420 102 L420 158 L304 158 Z',
      'M434 102 L508 102 Q530 106 546 138 L548 158 L434 158 Z',
    ],
    wheelR: 45,
    stretch: 1.24,
  },
}

export default function CarArt({ body, color, view = 'side', tone = 'light', className, label, transparent }: Props) {
  const uid = useId().replace(/:/g, '')
  const s = shapes[body]
  const light = tone === 'light'
  const bg1 = light ? '#ecebe7' : '#24272b'
  const bg2 = light ? '#d9d8d3' : '#14161a'
  const viewBox = view === 'wheel' ? '450 100 330 250' : '10 14 780 320'

  if (view === 'cabin') {
    return (
      <svg role="img" aria-label={label} viewBox="0 0 800 400" className={className} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}c`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b2e33" />
            <stop offset="1" stopColor="#101214" />
          </linearGradient>
          <linearGradient id={`${uid}w`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9fb4c4" />
            <stop offset="1" stopColor="#4c5c68" />
          </linearGradient>
        </defs>
        <rect width="800" height="400" fill={`url(#${uid}c)`} />
        {/* windshield */}
        <path d="M120 0 L680 0 L620 150 L180 150 Z" fill={`url(#${uid}w)`} opacity=".55" />
        {/* dashboard */}
        <path d="M0 200 Q400 120 800 200 L800 400 L0 400 Z" fill="#1a1c1f" />
        <path d="M0 200 Q400 120 800 200" stroke="#3a3e44" strokeWidth="3" fill="none" />
        {/* centre screen */}
        <rect x="330" y="190" width="140" height="84" rx="8" fill="#0a0b0c" stroke="#3a3e44" strokeWidth="2" />
        <rect x="340" y="200" width="120" height="64" rx="4" fill="#15303b" />
        <circle cx="400" cy="232" r="14" fill="none" stroke="#f26a38" strokeWidth="3" />
        {/* vents */}
        <rect x="280" y="206" width="38" height="16" rx="3" fill="#0a0b0c" />
        <rect x="482" y="206" width="38" height="16" rx="3" fill="#0a0b0c" />
        {/* steering wheel */}
        <circle cx="210" cy="285" r="78" fill="none" stroke="#08090a" strokeWidth="16" />
        <circle cx="210" cy="285" r="22" fill="#08090a" />
        <path d="M132 285 H188 M232 285 H288 M210 307 V363" stroke="#08090a" strokeWidth="12" />
        {/* console */}
        <rect x="360" y="300" width="80" height="100" fill="#0e0f11" />
        <circle cx="400" cy="330" r="10" fill="#2b2e33" />
        {/* seats */}
        <path d="M560 400 L580 250 Q600 220 650 222 L720 230 Q760 240 764 290 L770 400 Z" fill={shade(color, -0.7)} />
        <path d="M580 250 Q600 220 650 222 L720 230" stroke="#0a0b0c" strokeWidth="2" fill="none" opacity=".5" />
      </svg>
    )
  }

  const R = s.wheelR
  const GROUND = 280
  const wheels = [
    { x: 210, y: GROUND - R },
    { x: 600, y: GROUND - R },
  ]

  return (
    <svg role="img" aria-label={label} viewBox={viewBox} className={className} preserveAspectRatio={view === 'wheel' ? 'xMidYMid slice' : 'xMidYMid meet'}>
      <defs>
        <linearGradient id={`${uid}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={bg1} />
          <stop offset="1" stopColor={bg2} />
        </linearGradient>
        <linearGradient id={`${uid}body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(color, 0.28)} />
          <stop offset=".45" stopColor={color} />
          <stop offset="1" stopColor={shade(color, -0.4)} />
        </linearGradient>
        <linearGradient id={`${uid}glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ea2b1" />
          <stop offset="1" stopColor="#222a31" />
        </linearGradient>
        <radialGradient id={`${uid}rim`} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#e6e7e9" />
          <stop offset="1" stopColor="#7d8186" />
        </radialGradient>
        <radialGradient id={`${uid}shadow`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity={light ? 0.38 : 0.6} />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {!transparent && (
        <>
          <rect x="-3000" y="-3000" width="6800" height="6000" fill={light ? '#ebeae6' : '#1d2024'} />
          <rect x="-3000" y={GROUND} width="6800" height="3000" fill={light ? '#e0dfda' : '#101215'} />
        </>
      )}
      <ellipse cx="404" cy={GROUND + 3} rx="372" ry="16" fill={`url(#${uid}shadow)`} />
      <clipPath id={`${uid}clip`}>
        <path d={s.body} transform={`translate(0 262) scale(1 ${s.stretch}) translate(0 -262)`} />
      </clipPath>

      {/* body (stretched vertically per body type, anchored at the sill) */}
      <g transform={`translate(0 262) scale(1 ${s.stretch}) translate(0 -262)`}>
      <path d={s.body} fill={`url(#${uid}body)`} />
      {s.glass.map((d, i) => (
        <path key={i} d={d} fill={`url(#${uid}glass)`} />
      ))}
      {/* shoulder highlight + sill */}
      <path d="M92 214 Q400 196 726 216" stroke="#fff" strokeOpacity=".22" strokeWidth="3" fill="none" />
      <path d="M96 246 L720 246" stroke="#000" strokeOpacity=".18" strokeWidth="6" />
      {/* door cut + handles */}
      <path d="M382 126 L382 246 M222 150 L222 246" stroke="#000" strokeOpacity=".28" strokeWidth="2" />
      <rect x="338" y="190" width="26" height="5" rx="2.5" fill="#000" fillOpacity=".35" />
      <rect x="448" y="190" width="26" height="5" rx="2.5" fill="#000" fillOpacity=".35" />
      {/* lamps */}
      <path d="M700 196 Q726 200 736 214 L704 214 Z" fill="#f7f4e8" />
      <path d="M66 214 L90 214 L90 230 L66 230 Z" fill="#b3261e" />
      <rect x="700" y="236" width="40" height="6" rx="3" fill="#000" fillOpacity=".35" />
      </g>
      {/* wheel arches + wheels */}
      {wheels.map((w, i) => (
        <g key={i}>
          <g clipPath={`url(#${uid}clip)`}>
            <circle cx={w.x} cy={w.y} r={R + 8} fill="#0b0c0e" />
          </g>
          <circle cx={w.x} cy={w.y} r={R} fill="#141618" />
          <circle cx={w.x} cy={w.y} r={R * 0.66} fill={`url(#${uid}rim)`} />
          {[0, 72, 144, 216, 288].map((a) => (
            <line
              key={a}
              x1={w.x}
              y1={w.y}
              x2={w.x + Math.cos((a * Math.PI) / 180) * R * 0.6}
              y2={w.y + Math.sin((a * Math.PI) / 180) * R * 0.6}
              stroke="#4d5156"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ))}
          <circle cx={w.x} cy={w.y} r="8" fill="#2b2e33" />
        </g>
      ))}
    </svg>
  )
}
