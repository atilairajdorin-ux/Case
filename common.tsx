import { ButtonHTMLAttributes, ReactNode } from 'react'

export function Btn({
  on,
  children,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { on?: boolean; children: ReactNode }) {
  return (
    <button {...rest} className={`btn whitespace-nowrap ${on ? 'btn-on' : ''} ${className}`}>
      {children}
    </button>
  )
}

export function Eye({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
      <path d="M17.9 17.9A10.1 10.1 0 0112 19C5.6 19 2 12 2 12a18 18 0 015.1-5.9M9.9 5.1A9.7 9.7 0 0112 5c6.4 0 10 7 10 7a18 18 0 01-2.2 3.2M1 1l22 22" />
    </svg>
  )
}

export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <div className="text-[11px] tracking-[0.35em] text-rog-blue/90 font-semibold">{kicker}</div>
      <h2 className="font-display text-2xl sm:text-3xl font-black title-grad leading-tight">{title}</h2>
    </div>
  )
}
