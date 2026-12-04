import { motion } from 'framer-motion'
import { intro, now, profile } from '../data/profile'
import { Arrow, Container, ease } from './ui'

// Headline, split into words so each can rise into place. `em` words are set in italic accent.
const headline: { w: string; em?: boolean }[] = [
  { w: 'Software' },
  { w: 'engineer' },
  { w: 'working' },
  { w: 'across' },
  { w: 'the' },
  { w: 'web,', em: true },
  { w: 'machine', em: true },
  { w: 'learning', em: true },
  { w: 'and' },
  { w: 'the' },
  { w: 'systems' },
  { w: 'underneath.' },
]

export function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-20 sm:pt-36 sm:pb-28">
      <Container>
        <motion.div
          className="flex flex-wrap items-center gap-x-8 gap-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="label">Portfolio · 2026</span>
          <span className="label">{profile.role}</span>
          <span className="label inline-flex items-center gap-2">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            {profile.status}
          </span>
        </motion.div>

        <h1 className="mt-10 max-w-[16ch] font-serif text-[clamp(2.9rem,8.4vw,8.5rem)] leading-[0.93] tracking-[-0.02em] sm:mt-14">
          {headline.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
              <motion.span
                className={`inline-block ${word.em ? 'text-accent italic' : ''}`}
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.15 + i * 0.045, ease }}
              >
                {word.w}
              </motion.span>
              {i < headline.length - 1 && ' '}
            </span>
          ))}
        </h1>

        <div className="mt-16 grid gap-12 sm:mt-24 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease }}
          >
            <p className="max-w-md text-lg leading-relaxed text-ink/80">{intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px]">
              <a href="#work" className="group inline-flex items-center gap-2 font-medium">
                <span className="link-u">See selected work</span>
                <Arrow dir="s" className="size-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a href="#resumes" className="group inline-flex items-center gap-2 text-muted hover:text-ink">
                <span className="link-u">Download a résumé</span>
              </a>
            </div>
          </motion.div>

          <motion.dl
            className="lg:col-span-6 lg:col-start-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease }}
          >
            {now.map((row) => (
              <div key={row.k} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line py-3.5 last:border-b">
                <dt className="label pt-1">{row.k}</dt>
                <dd className="text-[15px] leading-snug">{row.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </Container>
    </section>
  )
}
