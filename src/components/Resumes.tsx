import { motion } from 'framer-motion'
import { resumes } from '../data/profile'
import { Arrow, Container, SectionHeader, ease } from './ui'

/** A tiny drawing of a one-page résumé; the accent bar marks what this version emphasises. */
function Sheet({ variant }: { variant: number }) {
  const blocks = [
    [3, 2, 4],
    [2, 4, 3],
    [4, 3, 2],
  ][variant % 3]
  return (
    <div className="aspect-[8.5/11] w-full bg-[#fbfaf7] p-[9%] shadow-[0_1px_0_rgba(0,0,0,0.04),0_18px_40px_-18px_rgba(0,0,0,0.35)]">
      <div className="mx-auto h-[4.5%] w-1/2 bg-[#141413]" />
      <div className="mx-auto mt-[3%] h-[1.6%] w-2/3 bg-[#141413]/30" />
      <div className="mx-auto mt-[2%] h-[1.2%] w-3/4 bg-[#141413]/20" />
      {blocks.map((lines, b) => (
        <div key={b} className="mt-[7%]">
          <div className={`h-[0.4rem] w-1/3 ${b === 0 ? 'bg-[#e2471b]' : 'bg-[#141413]/70'}`} />
          <div className="mt-[3%] h-px w-full bg-[#141413]/60" />
          {Array.from({ length: lines }, (_, i) => (
            <div key={i} className="mt-[3%] h-[0.22rem] bg-[#141413]/15" style={{ width: `${70 + ((i * 37 + b * 11) % 30)}%` }} />
          ))}
        </div>
      ))}
    </div>
  )
}

export function Resumes() {
  return (
    <section id="resumes" className="py-24 sm:py-32">
      <Container>
        <SectionHeader
          no="04"
          label="Résumés"
          title={
            <>
              Pick the one that <em className="text-accent">fits the role</em>
            </>
          }
          aside={<p className="label hidden max-w-[16rem] text-right sm:block">Same person, three focuses. Each is one page, PDF.</p>}
        />

        <div className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-10">
          {resumes.map((r, i) => (
            <motion.article
              key={r.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease }}
              className="group"
            >
              <a href={r.file} target="_blank" rel="noopener noreferrer" className="block bg-paper-2 px-[14%] pt-[12%] pb-[10%]" aria-label={`Open the ${r.title} résumé`}>
                <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:-rotate-1">
                  <Sheet variant={i} />
                </div>
              </a>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-line pb-4">
                <h3 className="font-serif text-3xl leading-tight">{r.title}</h3>
                <span className="label">0{i + 1}</span>
              </div>
              <p className="label mt-4">{r.focus}</p>
              <ul className="mt-4 space-y-1.5 text-[15px] text-ink/80">
                {r.emphasis.map((e) => (
                  <li key={e} className="flex gap-3">
                    <span className="text-accent">—</span>
                    {e}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3">
                <a
                  href={r.file}
                  download={r.downloadAs}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-ink px-4 py-3 text-[14px] font-medium text-paper transition-colors hover:bg-accent"
                >
                  Download <Arrow dir="s" className="size-3.5" />
                </a>
                <a
                  href={r.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-ink/80 px-4 py-3 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  View <Arrow className="size-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
