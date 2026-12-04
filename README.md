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
| 3D | Three.js: an interactive plot map in the hero, lazy-loaded in its own chunk |
| Motion | Framer Motion (word-by-word headline, scroll reveals, cursor-following preview, slide-over panel) |
| Data | Live "recently pushed" feed from the GitHub REST API, cached in `sessionStorage` |
| CI/CD | GitHub Actions: type-check, build and deploy to GitHub Pages on every push to `main` |

## Design

Editorial and type-led rather than gradient-heavy: warm paper and ink with a single vermilion accent,
**Instrument Serif** for display, **Geist** / **Geist Mono** for text and labels, hairline rules and a light paper grain.
Light and dark themes follow the system until toggled.

## Features

- Interactive 3D housing-society map in the hero (Three.js): plots extruded by development class, drag to turn, hover to read, follows the theme
- Numbered project index with a cursor-following cover preview and a slide-over case study (keyboard: ← → Esc)
- Cover art is generated SVG, one motif per project; no stock images
- Three resume variants, each one page: Software Engineer, AI / ML Engineer, Data Scientist
- Live "recently pushed" list from the GitHub REST API (cached, fails quietly)
- Live Pakistan time in the header and footer
- Accessible: skip link, focus styles, dialog semantics, `prefers-reduced-motion` support

## Project structure

```
src/
├── components/   Navbar, Hero, Work, CaseStudy, Cover, GithubActivity, Experience, About, Resumes, Contact, ui
├── data/         profile (incl. resumes), experience, projects, skills  ← edit these to update content
├── hooks/        useTheme, useActiveSection, useClock, useGithubRepos
└── index.css     design tokens (paper / ink / accent) and utilities
resume/           HTML sources for the three resumes + build.ps1 (renders PDFs into public/resumes/)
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

- Add a project: append to `src/data/projects.ts` and pick a cover `motif` and `tone`.
- Update experience: `src/data/experience.ts`.
- Resumes: edit `resume/*.html`, then run `resume/build.ps1` (Windows, uses headless Edge) to regenerate the PDFs.

Every push to `main` deploys automatically.
