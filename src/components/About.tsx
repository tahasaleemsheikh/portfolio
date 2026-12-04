import { about } from '../data/profile'
import { figures, skills } from '../data/skills'
import { Container, Reveal, SectionHeader } from './ui'

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          no="03"
          label="About"
          title={
            <>
              A little more <em className="text-accent">about me</em>
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-4">
          <Reveal className="space-y-6 lg:col-span-6">
            <p className="font-serif text-3xl leading-snug sm:text-[2.6rem] sm:leading-[1.15]">{about[0]}</p>
            {about.slice(1).map((p) => (
              <p key={p.slice(0, 24)} className="max-w-xl text-[17px] leading-relaxed text-ink/80">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p className="label border-b border-line pb-3">Tools I use</p>
            <dl>
              {skills.map((g) => (
                <div key={g.title} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-4">
                  <dt className="text-[14px] text-muted">{g.title}</dt>
                  <dd className="text-[15px] leading-relaxed">{g.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px bg-line sm:grid-cols-3">
          {figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08} className="bg-paper py-8 sm:pr-8">
              <p className="font-serif text-7xl leading-none">{f.value}</p>
              <p className="label mt-3">{f.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
