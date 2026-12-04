export type Workstream = { title: string; description: string; icon: 'dashboard' | 'api' | 'components' }

export type Experience = {
  role: string
  org: string
  place: string
  period: string
  summary: string
  workstreams: Workstream[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    role: 'Web Development Intern',
    org: 'Agenzo Pvt. Ltd.',
    place: 'Remote',
    period: 'Jul 2026 – Sep 2026',
    summary:
      'Built the front-end foundation of Kirayana, a retail and inventory platform: the web admin dashboard, the API layer that talks to the backend, and the shared UI component system.',
    workstreams: [
      {
        icon: 'dashboard',
        title: 'Kirayana Web Admin',
        description:
          'React 19 + Vite dashboard with routing, role and store guards, and live KPIs for products, low stock, suppliers, purchase orders and stock movement. Loading, error and retry states on every view; Vitest unit tests and Playwright end-to-end tests.',
      },
      {
        icon: 'api',
        title: 'Typed API Client',
        description:
          'Central Axios + TanStack Query layer: environment-driven config, auth and error interceptors, a single normalised ApiError type, query-key factories and mutation patterns. 17 tests, including a mock-server integration test.',
      },
      {
        icon: 'components',
        title: 'Shared Component System',
        description:
          '12 reusable components (Button, Input, Select, Table, Modal, ConfirmDialog, StatCard and more) built on design tokens, delivered both as React components and as framework-free Web Components with dark mode.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'TanStack Query', 'Axios', 'Zustand', 'Tailwind CSS v4', 'Vitest', 'Playwright', 'Docker'],
  },
]

export const education = {
  degree: 'BS Computer Science',
  school: 'FAST National University of Computer & Emerging Sciences',
  period: '2023 – 2027 (expected)',
  coursework: [
    'Web Programming',
    'Database Systems',
    'Data Structures & Algorithms',
    'Software Engineering',
    'Operating Systems',
    'Computer Networks',
    'Artificial Intelligence',
    'Deep Learning for Perception',
  ],
}
