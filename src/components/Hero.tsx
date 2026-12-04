import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { highlights, profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { ButtonLink } from './ui'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const } }),
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

const code: { k: string; v: string; type: 'str' | 'arr' | 'bool' }[] = [
  { k: 'role', v: '"Software Engineer"', type: 'str' },
  { k: 'study', v: '"BS CS @ FAST-NUCES \'27"', type: 'str' },
  { k: 'stack', v: '["React", "Node", "Python", "C++"]', type: 'arr' },
  { k: 'focus', v: '["Full-stack", "AI/ML", "Systems"]', type: 'arr' },
  { k: 'shipping', v: 'true', type: 'bool' },
]

function Terminal() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-ink-900/80 dark:shadow-black/40">
      <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-white/5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-slate-400">~/taha/profile.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm">
        <code>
          <span className="text-fuchsia-500 dark:text-fuchsia-400">const</span>{' '}
          <span className="text-sky-600 dark:text-sky-300">taha</span> <span className="text-slate-400">=</span> {'{'}
          {'\n'}
          {code.map((line) => (
            <span key={line.k}>
              {'  '}
              <span className="text-brand-500 dark:text-brand-400">{line.k}</span>
              <span className="text-slate-400">: </span>
              <span className={line.type === 'bool' ? 'text-amber-500 dark:text-amber-300' : 'text-emerald-600 dark:text-emerald-300'}>{line.v}</span>
              <span className="text-slate-400">,</span>
              {'\n'}
            </span>
          ))}
          {'}'}
          {'\n'}
          <span className="text-slate-400 italic">// now: Terralyt (FYP) · 3D maps + deep learning</span>
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent-400" />
        </code>
      </pre>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background: grid + glowing orbs */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 text-slate-900 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)] dark:text-white" />
        <motion.div
          className="absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-40 -right-32 size-96 rounded-full bg-accent-400/20 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.available}
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-4xl leading-[1.05] font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white"
          >
            Hi, I’m {profile.shortName}.
            <br />
            <span className="text-gradient">{profile.tagline}</span>
          </motion.h1>

          <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show" className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            {profile.intro}
          </motion.p>

          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show" className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects">
              View my work <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Get in touch
            </ButtonLink>
          </motion.div>

          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" className="mt-9 flex items-center gap-5 text-slate-500 dark:text-slate-400">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-slate-900 dark:hover:text-white">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-slate-900 dark:hover:text-white">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-slate-900 dark:hover:text-white">
              <Mail className="size-5" />
            </a>
            <span className="h-5 w-px bg-slate-300 dark:bg-white/10" />
            <span className="inline-flex items-center gap-1.5 text-sm">
              <MapPin className="size-4" /> {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Terminal />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {highlights.map((h) => (
              <div key={h.label} className="rounded-2xl border border-slate-200 bg-white/70 p-4 backdrop-blur dark:border-white/10 dark:bg-white/[0.03]">
                <p className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                  <Counter to={h.value} suffix={h.suffix} />
                </p>
                <p className="mt-1 text-xs leading-snug text-slate-500">{h.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
