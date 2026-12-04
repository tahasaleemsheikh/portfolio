import { GraduationCap, Languages, MapPin } from 'lucide-react'
import { about, profile } from '../data/profile'
import { Reveal, Section, SectionHeading } from './ui'

const facts = [
  { icon: MapPin, text: profile.location },
  { icon: GraduationCap, text: 'BS Computer Science, 2023–2027' },
  { icon: Languages, text: 'English · Urdu' },
]

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHeading index="01" eyebrow="About" title="Engineer first," accent="stack second." />
        <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          {about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <ul className="flex flex-wrap gap-3 pt-3">
            {facts.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
              >
                <Icon className="size-4 text-brand-500 dark:text-brand-400" /> {text}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
