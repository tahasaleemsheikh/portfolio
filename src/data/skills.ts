export type SkillGroup = {
  title: string
  icon: 'code' | 'frontend' | 'backend' | 'data' | 'ai' | 'devops'
  items: string[]
}

export const skills: SkillGroup[] = [
  { title: 'Languages', icon: 'code', items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C++', 'SQL', 'HTML5', 'CSS3'] },
  {
    title: 'Frontend',
    icon: 'frontend',
    items: ['React', 'Vite', 'React Router', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Framer Motion', 'Web Components', 'CesiumJS'],
  },
  { title: 'Backend', icon: 'backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT auth', 'Socket.IO', 'Zod', 'Flask', 'Streamlit'] },
  { title: 'Data', icon: 'data', items: ['MongoDB', 'Mongoose', 'SQL Server', 'PostgreSQL / PostGIS', 'GeoJSON', 'QGIS'] },
  {
    title: 'AI / ML',
    icon: 'ai',
    items: ['PyTorch', 'TensorFlow / Keras', 'scikit-learn', 'Hugging Face', 'NumPy', 'Pandas', 'Google Earth Engine'],
  },
  {
    title: 'Quality & DevOps',
    icon: 'devops',
    items: ['Git & GitHub', 'GitHub Actions', 'Docker', 'Vitest', 'Playwright', 'Postman', 'OpenAPI', 'Vercel'],
  },
]

export const achievements = [
  { title: '100+', text: 'LeetCode problems solved in Python and C++' },
  { title: 'Udemy', text: 'AI Chatbots & Virtual Agents (2026)' },
  { title: 'CI-first', text: 'Tests, linting and docs in every serious project' },
]
