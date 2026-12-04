# Taha Saleem Sheikh · Portfolio

[![Build & Deploy](https://github.com/tahasaleemsheikh/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/tahasaleemsheikh/portfolio/actions/workflows/deploy.yml)

My personal portfolio: experience, projects and skills as a software engineer working across full-stack web, AI/ML and systems.

**Live:** https://tahasaleemsheikh.github.io/portfolio/

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19 + TypeScript (strict) |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens, class-based dark mode) |
| Motion | Framer Motion (scroll reveals, shared-layout nav and filter pills, animated project filtering) |
| Icons | lucide-react |
| Data | Live "recently pushed" feed from the GitHub REST API, cached in `sessionStorage` |
| CI/CD | GitHub Actions: type-check, build and deploy to GitHub Pages on every push to `main` |

## Features

- Light / dark theme that remembers your choice, with no flash on load
- Navbar highlights the section you are reading
- Project filtering (Full-Stack / AI-ML / Systems) with layout animations
- Animated counters, a code-style hero card and featured project visuals
- Accessible: semantic landmarks, skip link, keyboard-friendly menu, `prefers-reduced-motion` support
- Content is kept in typed data files (`src/data/*.ts`), separate from the components

## Project structure

```
src/
├── components/   Navbar, Hero, About, Experience, Projects, GithubActivity, Skills, Contact, Footer, ui
├── data/         profile, experience, projects, skills  ← edit these to update content
├── hooks/        useTheme, useActiveSection, useGithubRepos
├── App.tsx
├── main.tsx
└── index.css     Tailwind v4 theme tokens and utilities
```

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview
```

## Updating content

- Add a project: append to `src/data/projects.ts` (set `featured: true` to make it a large case-study card).
- Update experience: `src/data/experience.ts`.
- Replace the resume: overwrite `public/Taha_Saleem_Sheikh_Resume.pdf`.

Every push to `main` deploys automatically.
