import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-xs">React · TypeScript · Tailwind CSS · Framer Motion</p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white">
          Back to top <ArrowUp className="size-4" />
        </a>
      </div>
    </footer>
  )
}
