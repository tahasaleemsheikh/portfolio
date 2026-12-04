import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { categories, projects, type Category, type Project } from '../data/projects'
import { profile } from '../data/profile'
import { GithubIcon } from './BrandIcons'
import { GithubActivity } from './GithubActivity'
import { ButtonLink, Reveal, Section, SectionHeading, TagList } from './ui'

type Filter = 'all' | Category

/* ---------- Decorative visuals for the featured cards ---------- */

function ComplaintVisual() {
  const rows = [
    { t: 'Water leak · Block C', s: 'SLA 2h', c: 'bg-emerald-400' },
    { t: 'Lift fault · Tower 2', s: 'escalated', c: 'bg-amber-400' },
    { t: 'AC service · Lab 4', s: 'resolved', c: 'bg-emerald-400' },
    { t: 'Power trip · Hostel', s: 'assigned', c: 'bg-sky-400' },
  ]
  return (
    <div className="w-full max-w-xs space-y-2.5">
      {rows.map((r, i) => (
        <motion.div
          key={r.t}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i + 0.2 }}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 font-mono text-xs text-slate-300 backdrop-blur"
        >
          <span className={`size-2 rounded-full ${r.c} shadow-[0_0_10px_currentColor]`} />
          <span className="flex-1 truncate">{r.t}</span>
          <em className="text-slate-500 not-italic">{r.s}</em>
        </motion.div>
      ))}
    </div>
  )
}

function TerralytVisual() {
  const levels = ['h', 'm', 'l', 'h', 'm', 'h', 'l', 'm', 'l', 'm', 'h', 'l', 'm', 'h', 'm', 'l']
  const style = { h: 'h-16 bg-emerald-400/90', m: 'h-10 bg-amber-400/90', l: 'h-5 bg-rose-400/90' } as const
  return (
    <div className="grid grid-cols-4 items-end gap-2.5 [transform:rotateX(55deg)_rotateZ(-40deg)] [transform-style:preserve-3d]">
      {levels.map((l, i) => (
        <motion.span
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.04 * i + 0.2, type: 'spring', stiffness: 160, damping: 14 }}
          className={`block w-10 origin-bottom rounded-md shadow-lg shadow-black/40 ${style[l as keyof typeof style]}`}
        />
      ))}
    </div>
  )
}

/* ---------- Cards ---------- */

function FeatureCard({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4 }}
      className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white lg:grid-cols-2 dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div
        className={`relative grid min-h-64 place-items-center overflow-hidden bg-ink-900 p-10 ${flip ? 'lg:order-2' : ''}`}
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100 ${
            p.visual === 'terralyt'
              ? 'bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.35),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(16,185,129,0.3),transparent_55%)]'
              : 'bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.45),transparent_60%),radial-gradient(circle_at_90%_80%,rgba(34,211,238,0.25),transparent_55%)]'
          }`}
        />
        <div className="bg-grid absolute inset-0 text-white opacity-40" />
        <div className="relative transition-transform duration-500 group-hover:scale-105">
          {p.visual === 'terralyt' ? <TerralytVisual /> : <ComplaintVisual />}
        </div>
      </div>

      <div className="flex flex-col p-7 sm:p-10">
        <span className="mb-4 w-fit rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-600 dark:text-brand-400">{p.badge}</span>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{p.title}</h3>
        <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
        {p.bullets && (
          <ul className="mt-5 space-y-2.5">
            {p.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand-400 to-accent-400" />
                {b}
              </li>
            ))}
          </ul>
        )}
        <TagList items={p.tags} className="mt-6" />
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {p.live && (
            <ButtonLink href={p.live} external size="sm">
              Live demo <ExternalLink className="size-3.5" />
            </ButtonLink>
          )}
          {p.repo && (
            <ButtonLink href={p.repo} external size="sm" variant="ghost">
              <GithubIcon className="size-4" /> Source
            </ButtonLink>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <motion.a
      layout
      href={p.repo ?? p.live}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-brand-400/60 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-brand-400/40"
    >
      <span className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-brand-500/0 blur-3xl transition-colors duration-500 group-hover:bg-brand-500/20" />
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs tracking-wide text-brand-600 uppercase dark:text-brand-400">{p.kind}</span>
        <ArrowUpRight className="size-5 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 dark:group-hover:text-white" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{p.title}</h3>
      <p className="mt-2 mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
      <TagList items={p.tags} className="mt-auto" />
    </motion.a>
  )
}

/* ---------- Section ---------- */

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all')

  const { featured, rest } = useMemo(() => {
    const list = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))
    return { featured: list.filter((p) => p.featured), rest: list.filter((p) => !p.featured) }
  }, [filter])

  return (
    <Section id="projects">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading index="03" eyebrow="Projects" title="Selected" accent="work" />
        <Reveal className="mb-12">
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-white/[0.03]">
            {categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  filter === c.id ? 'text-white dark:text-ink-950' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {filter === c.id && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-xl bg-slate-900 dark:bg-white"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{c.label}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <motion.div layout className="space-y-6">
        <AnimatePresence mode="popLayout">
          {featured.map((p, i) => (
            <FeatureCard key={p.title} p={p} flip={i % 2 === 1} />
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {rest.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>

      <GithubActivity />

      <Reveal className="mt-12 text-center">
        <ButtonLink href={`${profile.github}?tab=repositories`} external variant="ghost">
          <GithubIcon className="size-4" /> See all repositories on GitHub
        </ButtonLink>
      </Reveal>
    </Section>
  )
}
