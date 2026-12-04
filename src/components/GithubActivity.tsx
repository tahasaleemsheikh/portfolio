import { motion } from 'framer-motion'
import { Activity, Star } from 'lucide-react'
import { profile } from '../data/profile'
import { hiddenRepos } from '../data/projects'
import { useGithubRepos } from '../hooks/useGithubRepos'
import { Reveal } from './ui'

const langColor: Record<string, string> = {
  JavaScript: 'bg-yellow-400',
  TypeScript: 'bg-blue-500',
  Python: 'bg-sky-500',
  'C++': 'bg-pink-500',
  HTML: 'bg-orange-500',
  'Jupyter Notebook': 'bg-orange-400',
}

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

function timeAgo(iso: string) {
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000)
  if (Math.abs(days) < 1) return 'today'
  if (Math.abs(days) < 30) return rtf.format(days, 'day')
  const months = Math.round(days / 30)
  if (Math.abs(months) < 12) return rtf.format(months, 'month')
  return rtf.format(Math.round(months / 12), 'year')
}

const prettify = (name: string) => name.replace(/[-_]+/g, ' ').trim()

export function GithubActivity() {
  const state = useGithubRepos(profile.githubUser, hiddenRepos)

  // On API failure (e.g. rate limit) the block quietly disappears; the curated projects above remain.
  if (state.status === 'error') return null

  return (
    <Reveal className="mt-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <Activity className="size-4" />
        </span>
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">Recently pushed on GitHub</h3>
          <p className="text-sm text-slate-500">Live from the GitHub API</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {state.status === 'loading'
          ? Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-white/5 dark:bg-white/[0.03]" />
            ))
          : state.repos.map((r, i) => (
              <motion.a
                key={r.name}
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand-400/60 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-brand-400/40"
              >
                <span className="truncate font-mono text-sm font-medium text-slate-900 capitalize group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                  {prettify(r.name)}
                </span>
                <span className="mt-1 line-clamp-1 text-xs text-slate-500">{r.description || 'No description'}</span>
                <span className="mt-auto flex items-center gap-4 pt-3 text-xs text-slate-500">
                  {r.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`size-2.5 rounded-full ${langColor[r.language] ?? 'bg-slate-400'}`} />
                      {r.language}
                    </span>
                  )}
                  {r.stargazers_count > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3" /> {r.stargazers_count}
                    </span>
                  )}
                  <span className="ml-auto">{timeAgo(r.pushed_at)}</span>
                </span>
              </motion.a>
            ))}
      </div>
    </Reveal>
  )
}
