import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Download, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { Reveal, Section } from './ui'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <Section id="contact">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-slate-200 bg-white px-6 py-16 text-center sm:px-16 sm:py-24 dark:border-white/10 dark:bg-ink-900">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute -top-32 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="absolute -bottom-40 left-1/4 size-80 rounded-full bg-accent-400/15 blur-3xl" />
            <div className="bg-grid absolute inset-0 text-slate-900 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] dark:text-white" />
          </div>

          <p className="font-mono text-sm text-brand-500 dark:text-brand-400">
            05 <span className="text-slate-400 dark:text-slate-600">/</span> Contact
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            Let’s build something <span className="text-gradient">together.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-400">
            I’m looking for software engineering internships and graduate roles: full-stack, frontend, backend or ML. Email is the fastest way to reach me.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-accent-400 px-6 py-3.5 font-semibold text-ink-950 shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5 hover:shadow-brand-500/40"
            >
              <Mail className="size-5" /> {profile.email}
            </a>
            <button
              onClick={copy}
              className="inline-flex w-40 items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 py-3.5 font-semibold text-slate-800 transition-colors hover:border-brand-400 dark:border-white/15 dark:text-slate-200"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <Check className="size-5" /> Copied
                  </motion.span>
                ) : (
                  <motion.span key="copy" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
                    <Copy className="size-5" /> Copy email
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-slate-900 dark:hover:text-white">
              <GithubIcon className="size-4" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-slate-900 dark:hover:text-white">
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
            <a href={profile.resume} download className="inline-flex items-center gap-2 hover:text-slate-900 dark:hover:text-white">
              <Download className="size-4" /> Resume (PDF)
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
