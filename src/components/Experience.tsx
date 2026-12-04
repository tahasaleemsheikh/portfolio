import type { ReactNode } from 'react'
import { education, experience } from '../data/experience'
import { Container, Reveal, SectionHeader } from './ui'

function Row({ period, title, org, children }: { period: string; title: string; org: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-4">
      <p className="label lg:col-span-3">{period}</p>
      <div className="lg:col-span-4">
        <h3 className="font-serif text-3xl leading-tight sm:text-4xl">{title}</h3>
        <p className="mt-2 text-[15px] text-muted">{org}</p>
      </div>
      <div className="lg:col-span-5">{children}</div>
    </Reveal>
  )
}

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          no="02"
          label="Experience"
          title={
            <>
              Work &amp; <em className="text-accent">study</em>
            </>
          }
        />

        {experience.map((job) => (
          <Row key={job.org} period={job.period} title={job.role} org={`${job.org} · ${job.place}`}>
            <p className="text-[17px] leading-relaxed">{job.summary}</p>
            <ul className="mt-6">
              {job.workstreams.map((w) => (
                <li key={w.title} className="border-t border-line py-4">
                  <p className="text-[15px] font-medium">{w.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{w.description}</p>
                </li>
              ))}
            </ul>
            <p className="label mt-4 leading-relaxed">{job.stack.join(' · ')}</p>
          </Row>
        ))}

        <Row period={education.period} title={education.degree} org={education.school}>
          <p className="text-[17px] leading-relaxed">
            Chiniot-Faisalabad campus. Courses that shaped most of the work on this page:
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{education.coursework.join(', ')}.</p>
        </Row>
        <div className="border-t border-line" />
      </Container>
    </section>
  )
}
