import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { categories, projects, type Category } from '../data/projects'
import { CaseStudy } from './CaseStudy'
import { Cover } from './Cover'
import { GithubActivity } from './GithubActivity'
import { Arrow, Container, SectionHeader, ease } from './ui'

type Filter = 'all' | Category

function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setFine(mq.matches)
    const on = (e: MediaQueryListEvent) => setFine(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return fine
}

export function Work() {
  const [filter, setFilter] = useState<Filter>('all')
  const [hovered, setHovered] = useState<string | null>(null)
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const fine = useFinePointer()

  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter])

  // Cursor-following preview
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 350, damping: 35, mass: 0.5 })
  const y = useSpring(my, { stiffness: 350, damping: 35, mass: 0.5 })

  const openIndex = openSlug ? projects.findIndex((p) => p.slug === openSlug) : -1
  const open = openIndex >= 0 ? projects[openIndex] : null

  const close = useCallback(() => setOpenSlug(null), [])
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenSlug((slug) => {
        const i = projects.findIndex((p) => p.slug === slug)
        return projects[(i + dir + projects.length) % projects.length].slug
      }),
    [],
  )

  const hoveredProject = projects.find((p) => p.slug === hovered)

  return (
    <section id="work" className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          no="01"
          label="Selected work"
          title={
            <>
              Things I’ve <em className="text-accent">built</em>
            </>
          }
          aside={
            <div role="tablist" aria-label="Filter projects" className="flex flex-wrap justify-end gap-x-5 gap-y-1">
              {categories.map((c) => {
                const count = c.id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(c.id as Category)).length
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={filter === c.id}
                    onClick={() => setFilter(c.id)}
                    className={`label transition-colors ${filter === c.id ? 'text-ink' : 'hover:text-ink'}`}
                  >
                    {filter === c.id ? '● ' : ''}
                    {c.label} <sup className="text-[9px]">{count}</sup>
                  </button>
                )
              })}
            </div>
          }
        />

        <div className="hidden grid-cols-12 gap-4 pb-3 md:grid">
          <span className="label col-span-1">No.</span>
          <span className="label col-span-5">Project</span>
          <span className="label col-span-3">Field</span>
          <span className="label col-span-2">Stack</span>
          <span className="label col-span-1 text-right">Year</span>
        </div>

        <ul
          onMouseMove={(e) => {
            mx.set(e.clientX)
            my.set(e.clientY)
          }}
          onMouseLeave={() => setHovered(null)}
          className="border-t border-line"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((p) => {
              const no = projects.indexOf(p) + 1
              const dim = hovered !== null && hovered !== p.slug
              return (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="border-b border-line"
                >
                  <button
                    onClick={() => setOpenSlug(p.slug)}
                    onMouseEnter={() => setHovered(p.slug)}
                    onFocus={() => setHovered(p.slug)}
                    onBlur={() => setHovered(null)}
                    className={`group grid w-full grid-cols-12 items-baseline gap-4 py-5 text-left transition-opacity duration-300 sm:py-7 ${dim ? 'md:opacity-35' : ''}`}
                  >
                    <span className="label col-span-2 md:col-span-1">{String(no).padStart(2, '0')}</span>
                    <span className="col-span-10 font-serif text-3xl leading-none tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-5xl md:col-span-5">
                      {p.title}
                      <Arrow className="ml-3 inline size-5 -translate-y-1 text-accent opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span className="col-span-10 col-start-3 text-[14px] text-muted md:col-span-3 md:col-start-auto">{p.field}</span>
                    <span className="hidden truncate text-[14px] text-muted md:col-span-2 md:block">{p.stack.slice(0, 3).join(', ')}</span>
                    <span className="label hidden text-right md:col-span-1 md:block">{p.year}</span>
                  </button>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>

        <p className="label mt-6">Click a project to read how it was built.</p>

        <GithubActivity />
      </Container>

      {/* Floating preview (desktop only) */}
      {fine && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block"
          style={{ x, y }}
        >
          <AnimatePresence>
            {hoveredProject && !open && (
              <motion.div
                key={hoveredProject.slug}
                className="-translate-x-1/2 -translate-y-[115%] overflow-hidden shadow-2xl shadow-black/20"
                initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease }}
              >
                <Cover motif={hoveredProject.cover.motif} tone={hoveredProject.cover.tone} className="block w-80" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      <CaseStudy project={open} index={openIndex} onClose={close} onStep={step} />
    </section>
  )
}
