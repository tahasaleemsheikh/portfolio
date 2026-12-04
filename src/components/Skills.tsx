import { motion } from 'framer-motion'
import { BrainCircuit, Code, Database, LayoutTemplate, Server, ShieldCheck } from 'lucide-react'
import { achievements, skills, type SkillGroup } from '../data/skills'
import { Reveal, Section, SectionHeading } from './ui'

const icons: Record<SkillGroup['icon'], typeof Code> = {
  code: Code,
  frontend: LayoutTemplate,
  backend: Server,
  data: Database,
  ai: BrainCircuit,
  devops: ShieldCheck,
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading index="04" eyebrow="Skills" title="Tools I" accent="work with" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-brand-400/50 dark:border-white/10 dark:bg-white/[0.02]"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-400/15 text-brand-600 transition-transform group-hover:scale-110 dark:text-accent-400">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-semibold text-slate-900 dark:text-white">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm text-slate-700 transition-colors hover:bg-brand-500/10 hover:text-brand-600 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>

      <Reveal className="mt-5 grid gap-5 sm:grid-cols-3">
        {achievements.map((a) => (
          <div key={a.title} className="rounded-2xl border border-dashed border-slate-300 p-6 dark:border-white/10">
            <p className="text-gradient text-3xl font-extrabold">{a.title}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{a.text}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
