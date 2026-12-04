import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Project } from '../data/projects'
import { Cover } from './Cover'
import { Arrow, ease } from './ui'

type Props = { project: Project | null; index: number; onClose: () => void; onStep: (dir: 1 | -1) => void }

/** Slide-over panel with the full write-up for one project. */
export function CaseStudy({ project, index, onClose, onStep }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const isOpen = project !== null
  const handlers = useRef({ onClose, onStep })
  handlers.current = { onClose, onStep }

  useEffect(() => {
    if (!isOpen) return
    const prev = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handlers.current.onClose()
      if (e.key === 'ArrowRight') handlers.current.onStep(1)
      if (e.key === 'ArrowLeft') handlers.current.onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [project?.slug])

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="case-title">
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            ref={scrollRef}
            className="absolute inset-y-0 right-0 w-full max-w-2xl overflow-y-auto border-l border-line bg-paper"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/90 px-6 py-4 backdrop-blur sm:px-10">
              <span className="label">
                <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>&nbsp;&nbsp;Case study
              </span>
              <div className="flex items-center gap-5">
                <button onClick={() => onStep(-1)} className="label hover:text-ink" aria-label="Previous project">
                  Prev
                </button>
                <button onClick={() => onStep(1)} className="label hover:text-ink" aria-label="Next project">
                  Next
                </button>
                <button ref={closeRef} onClick={onClose} className="label text-ink">
                  Close ✕
                </button>
              </div>
            </div>

            <motion.div key={project.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="px-6 pt-10 pb-16 sm:px-10">
              <p className="label">
                {project.field} · {project.year}
              </p>
              <h3 id="case-title" className="mt-4 font-serif text-5xl leading-none tracking-tight sm:text-6xl">
                {project.title}
              </h3>
              {project.role && <p className="mt-4 text-[15px] text-muted">{project.role}</p>}

              <Cover motif={project.cover.motif} tone={project.cover.tone} className="mt-8 aspect-[4/3] w-full" />

              <p className="mt-8 text-xl leading-relaxed">{project.summary}</p>

              <h4 className="label mt-12 border-b border-line pb-3">What I did</h4>
              <ol className="mt-2">
                {project.points.map((p, i) => (
                  <li key={p} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-4 text-[15px] leading-relaxed">
                    <span className="label pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                    {p}
                  </li>
                ))}
              </ol>

              <h4 className="label mt-12 border-b border-line pb-3">Built with</h4>
              <p className="mt-4 text-[15px] leading-relaxed">{project.stack.join(' · ')}</p>

              <div className="mt-12 flex flex-wrap gap-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-[14px] font-medium text-paper transition-colors hover:bg-accent"
                  >
                    Visit live site <Arrow className="size-3.5" />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
                  >
                    Source on GitHub <Arrow className="size-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
