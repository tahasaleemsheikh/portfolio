import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useClock } from '../hooks/useClock'
import { Arrow, Container, ease } from './ui'

const channels = [
  { label: 'LinkedIn', href: profile.linkedin, note: 'taha-saleem-sheikh' },
  { label: 'GitHub', href: profile.github, note: profile.githubUser },
  { label: 'Email', href: `mailto:${profile.email}`, note: profile.email },
]

export function Contact() {
  const [copied, setCopied] = useState(false)
  const time = useClock(profile.timezone)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer id="contact" className="bg-ink pt-24 pb-10 text-paper sm:pt-32">
      <Container>
        <p className="label text-paper/50">
          <span className="text-accent">05</span>&nbsp;&nbsp;Contact
        </p>

        <motion.h2
          className="mt-8 font-serif text-[clamp(3rem,10vw,9.5rem)] leading-[0.9] tracking-[-0.02em]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
        >
          Have a role
          <br />
          in <em className="text-accent">mind?</em>
        </motion.h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-lg text-lg leading-relaxed text-paper/70">
              I’m looking for software engineering internships and graduate roles in web, ML or data. Email is the quickest way to reach me.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={`mailto:${profile.email}`} className="font-serif text-3xl underline decoration-paper/30 decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent sm:text-4xl">
                {profile.email}
              </a>
              <button onClick={copy} className="label text-paper/60 hover:text-paper" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? 'done' : 'copy'} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="inline-block">
                    {copied ? 'Copied ✓' : 'Copy'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>

          <ul className="border-t border-paper/15 lg:col-span-4 lg:col-start-9">
            {channels.map((c) => (
              <li key={c.label} className="border-b border-paper/15">
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4"
                >
                  <span className="text-[15px]">{c.label}</span>
                  <span className="flex items-center gap-3 truncate text-[13px] text-paper/50 group-hover:text-accent">
                    <span className="truncate">{c.note}</span>
                    <Arrow className="size-3.5 shrink-0" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-28 flex flex-col gap-4 border-t border-paper/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-paper/50">
            © {new Date().getFullYear()} {profile.name} · PKT {time}
          </p>
          <p className="label text-paper/50">Set in Instrument Serif &amp; Geist · Built with React, TypeScript &amp; Tailwind</p>
          <a href="#top" className="label text-paper/50 hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  )
}
