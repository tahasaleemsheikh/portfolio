import { useEffect, useState } from 'react'

export type Repo = {
  name: string
  description: string | null
  html_url: string
  language: string | null
  pushed_at: string
  stargazers_count: number
  fork: boolean
}

type State = { status: 'loading' } | { status: 'error' } | { status: 'ok'; repos: Repo[] }

const CACHE_KEY = 'gh-repos-v1'
const TTL_MS = 30 * 60 * 1000

/** Fetches a user's most recently pushed public repos, cached in sessionStorage. */
export function useGithubRepos(user: string, hidden: Set<string>, limit = 6): State {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    const pick = (all: Repo[]) => all.filter((r) => !r.fork && !hidden.has(r.name)).slice(0, limit)

    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) {
        const { at, repos } = JSON.parse(cached) as { at: number; repos: Repo[] }
        if (Date.now() - at < TTL_MS) {
          setState({ status: 'ok', repos: pick(repos) })
          return
        }
      }
    } catch {
      /* ignore bad cache */
    }

    fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=30`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status))
        return res.json() as Promise<Repo[]>
      })
      .then((repos) => {
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos }))
        } catch {
          /* storage full or unavailable */
        }
        setState({ status: 'ok', repos: pick(repos) })
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [user, hidden, limit])

  return state
}
