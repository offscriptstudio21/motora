interface Props {
  className?: string
  /** colour of letterforms */
  tone?: 'ink' | 'paper'
}

/** Typographic MOTORA wordmark — the O is a gauge ring with an accent needle. */
export default function Logo({ className = '', tone = 'ink' }: Props) {
  const fill = tone === 'ink' ? '#17191C' : '#F5F5F2'
  return (
    <span
      className={`inline-flex items-center font-display font-extrabold leading-none tracking-[-0.03em] ${className}`}
      style={{ color: fill, fontStretch: '112%' }}
      aria-label="MOTORA"
      role="img"
    >
      <span aria-hidden>M</span>
      <svg aria-hidden viewBox="0 0 24 24" className="mx-[0.02em] h-[0.78em] w-[0.78em] translate-y-[0.02em]">
        <circle cx="12" cy="12" r="9" fill="none" stroke={fill} strokeWidth="4.2" />
        <path d="M12 12 L17.4 6.6" stroke="#F26A38" strokeWidth="3.4" strokeLinecap="square" />
      </svg>
      <span aria-hidden>TORA</span>
    </span>
  )
}
