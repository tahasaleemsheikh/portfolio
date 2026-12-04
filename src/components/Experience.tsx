import { motion } from 'framer-motion'
import { Blocks, Briefcase, GraduationCap, LayoutDashboard, Workflow } from 'lucide-react'
import { education, experience, type Workstream } from '../data/experience'
import { Reveal, Section, SectionHeading, TagList } from './ui'

const icons: Record<Workstream['icon'], typeof Blocks> = {
  dashboard: LayoutDashboard,
  api: Workflow,
  components: Blocks,
}

function TimelineDot({ icon: Icon }: { icon: typeof Blocks }) {
  return (
    <span className="absolute -left-[3.9rem] top-1 grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-brand-500 sm:-left-[4.9rem] dark:border-white/10 dark:bg-ink-900 dark:text-brand-400">
      <Icon className="size-5" />
    </span>
  )
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading index="02" eyebrow="Experience" title="Where I’ve" accent="worked & studied" />

      <div className="relative ml-4 space-y-12 border-l border-slate-200 pl-10 sm:ml-6 sm:pl-14 dark:border-white/10">
        {experience.map((job) => (
          <Reveal key={job.org} className="relative">
            <TimelineDot icon={Briefcase} />
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-white/[0.02]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">{job.role}</h3>
                  <p className="mt-1 font-medium text-brand-600 dark:text-brand-400">
                    {job.org} · {job.place}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-slate-600 dark:bg-white/5 dark:text-slate-400">{job.period}</span>
              </div>
              <p className="mt-4 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-400">{job.summary}</p>

              <div className="mt-7 grid gap-4 md:grid-cols-3">
                {job.workstreams.map((w, i) => {
                  const Icon = icons[w.icon]
                  return (
                    <motion.div
                      key={w.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i, duration: 0.5 }}
                      whileHover={{ y: -4 }}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/5 dark:bg-white/[0.03]"
                    >
                      <span className="mb-4 grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-400/15 text-brand-600 dark:text-accent-400">
                        <Icon className="size-5" />
                      </span>
                      <h4 className="font-semibold text-slate-900 dark:text-white">{w.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{w.description}</p>
                    </motion.div>
                  )
                })}
              </div>

              <TagList items={job.stack} className="mt-7" />
            </div>
          </Reveal>
        ))}

        <Reveal className="relative">
          <TimelineDot icon={GraduationCap} />
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-white/[0.02]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">{education.degree}</h3>
                <p className="mt-1 font-medium text-brand-600 dark:text-brand-400">{education.school}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-slate-600 dark:bg-white/5 dark:text-slate-400">{education.period}</span>
            </div>
            <p className="mt-5 mb-3 text-sm font-semibold tracking-wide text-slate-500 uppercase">Relevant coursework</p>
            <TagList items={education.coursework} />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
