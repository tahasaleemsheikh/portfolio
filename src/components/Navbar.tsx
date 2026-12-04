import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useTheme } from '../hooks/useTheme'
import { useActiveSection } from '../hooks/useActiveSection'
import { useClock } from '../hooks/useClock'
import { Container, ease } from './ui'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'resumes', label: 'Resumes' },
  { id: 'contact', label: 'Contact' },
] as const

const ids = links.map((l) => l.id)

export function Navbar() {
  const { theme, toggle } = useTheme()
  const active = useActiveSection(ids)
  const time = useClock(profile.timezone)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled && !open ? 'border-b border-line bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <Container className="flex h-14 items-center justify-between gap-6">
          <a href="#top" className="text-[15px] font-medium tracking-tight" onClick={() => setOpen(false)}>
            {profile.name}
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 text-[14px]">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className={`relative py-1 transition-colors ${active === l.id ? 'text-ink' : 'text-muted hover:text-ink'}`}
                  >
                    {l.label}
                    {active === l.id && (
                      <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <span className="label hidden lg:inline" title="Local time in Pakistan">
              PKT {time}
            </span>
            <button onClick={toggle} className="label link-u hover:text-ink" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="label hover:text-ink md:hidden"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-paper pt-14 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease }}
          >
            <Container className="flex flex-1 flex-col justify-between pb-10">
              <ul className="mt-10 space-y-1">
                {links.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease }}
                    className="border-b border-line"
                  >
                    <a href={`#${l.id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-3 font-serif text-5xl">
                      {l.label}
                      <span className="label">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="flex justify-between">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="label">
                  LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="label">
                  GitHub
                </a>
                <span className="label">PKT {time}</span>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
