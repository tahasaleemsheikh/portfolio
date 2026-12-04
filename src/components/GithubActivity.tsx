import { profile } from '../data/profile'
import { hiddenRepos } from '../data/projects'
import { useGithubRepos } from '../hooks/useGithubRepos'
import { Arrow, Reveal } from './ui'

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

function timeAgo(iso: string) {
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000)
  if (Math.abs(days) < 1) return 'today'
  if (Math.abs(days) < 30) return rtf.format(days, 'day')
  const months = Math.round(days / 30)
  if (Math.abs(months) < 12) return rtf.format(months, 'month')
  return rtf.format(Math.round(months / 12), 'year')
}

export function GithubActivity() {
  const state = useGithubRepos(profile.githubUser, hiddenRepos, 5)

  // If the API is unavailable (e.g. rate-limited) the block is left out; the curated list above stands on its own.
  if (state.status === 'error') return null

  return (
    <Reveal className="mt-24 grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="label">Live from GitHub</p>
        <h3 className="mt-3 font-serif text-4xl leading-tight">Recently pushed</h3>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[14px] text-muted hover:text-ink">
          <span className="link-u">All repositories</span> <Arrow className="size-3" />
        </a>
      </div>
      <ul className="border-t border-line lg:col-span-8">
        {state.status === 'loading'
          ? Array.from({ length: 5 }, (_, i) => (
              <li key={i} className="flex h-[3.25rem] items-center border-b border-line">
                <span className="h-3 w-1/3 animate-pulse bg-ink/10" />
              </li>
            ))
          : state.repos.map((r) => (
              <li key={r.name} className="border-b border-line">
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-12 items-baseline gap-3 py-3.5 text-[14px]"
                >
                  <span className="col-span-8 truncate font-mono text-[13px] group-hover:text-accent sm:col-span-5">{r.name}</span>
                  <span className="hidden truncate text-muted sm:col-span-4 sm:block">{r.description || '—'}</span>
                  <span className="label col-span-4 text-right sm:col-span-3">
                    {r.language ? `${r.language} · ` : ''}
                    {timeAgo(r.pushed_at)}
                  </span>
                </a>
              </li>
            ))}
      </ul>
    </Reveal>
  )
}
