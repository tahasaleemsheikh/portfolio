import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1] as const

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
}

/** Fades and lifts its children into view once, when scrolled to. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Section opener: a hairline with a numbered label, then a large serif title. */
export function SectionHeader({ no, label, title, aside }: { no: string; label: string; title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-12 sm:mb-16">
      <motion.div
        className="h-px origin-left bg-line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      />
      <div className="mt-4 flex items-start justify-between gap-6">
        <p className="label">
          <span className="text-accent">{no}</span>&nbsp;&nbsp;{label}
        </p>
        {aside}
      </div>
      <Reveal>
        <h2 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">{title}</h2>
      </Reveal>
    </div>
  )
}

export function Arrow({ className = 'size-4', dir = 'ne' }: { className?: string; dir?: 'ne' | 'e' | 's' }) {
  const rotate = { ne: 0, e: 45, s: 135 }[dir]
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} style={{ transform: `rotate(${rotate}deg)` }} aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  )
}
