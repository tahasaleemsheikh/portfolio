import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

/** Fades and lifts its children into view once, when scrolled to. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  )
}

export function SectionHeading({ index, eyebrow, title, accent }: { index: string; eyebrow: string; title: string; accent?: string }) {
  return (
    <Reveal className="mb-12">
      <p className="mb-3 font-mono text-sm text-brand-500 dark:text-brand-400">
        {index} <span className="text-slate-400 dark:text-slate-600">/</span> {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </h2>
    </Reveal>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
      {children}
    </li>
  )
}

export function TagList({ items, className = '' }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  )
}

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  external?: boolean
  download?: boolean
}

export function ButtonLink({ href, children, variant = 'primary', size = 'md', external, download }: ButtonProps) {
  const sizes = { sm: 'px-4 py-2 text-sm', md: 'px-5 py-3 text-sm', lg: 'px-6 py-3.5 text-base' }
  const variants = {
    primary:
      'bg-gradient-to-r from-brand-500 to-accent-400 text-ink-950 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5',
    ghost:
      'border border-slate-300 text-slate-800 hover:border-brand-400 hover:text-brand-500 dark:border-white/15 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-white',
  }
  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 ${sizes[size]} ${variants[variant]}`}
    >
      {children}
    </a>
  )
}
