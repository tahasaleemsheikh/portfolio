export type Category = 'web' | 'ai' | 'systems'

export type Project = {
  title: string
  description: string
  categories: Category[]
  kind: string
  tags: string[]
  repo?: string
  live?: string
  featured?: boolean
  badge?: string
  bullets?: string[]
  visual?: 'complaint' | 'terralyt'
}

const gh = (name: string) => `https://github.com/tahasaleemsheikh/${name}`

export const categories: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Full-Stack' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'systems', label: 'Systems' },
]

export const projects: Project[] = [
  {
    title: 'Smart Complaint & Maintenance System',
    description:
      'Production-style MERN platform for tracking complaints and maintenance, with real-time updates, automated SLA tracking and escalation, audit logging, analytics and reports.',
    categories: ['web'],
    kind: 'Full-Stack',
    featured: true,
    badge: 'Featured · Full-Stack',
    visual: 'complaint',
    bullets: [
      'JWT access/refresh rotation with reuse detection, account lockout, Zod validation, Helmet',
      'Permission-based access control with 13 granular permissions',
      '36 automated tests, GitHub Actions CI, Docker Compose, deployed on Vercel',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Docker', 'CI/CD'],
    live: 'https://smart-complaint-management-system-six.vercel.app',
    repo: gh('smart-complaint-management-system'),
  },
  {
    title: 'Terralyt: Geospatial Intelligence',
    description:
      'Lets buyers and overseas Pakistanis inspect a housing society remotely: an interactive 3D map of every plot, a Low / Medium / High development rating from satellite data, and a 5-year forecast.',
    categories: ['ai', 'web'],
    kind: 'Final Year Project',
    featured: true,
    badge: 'Final Year Project · In progress',
    visual: 'terralyt',
    bullets: [
      'I own the CesiumJS 3D map (GIS data prepared in QGIS) and the ML pipeline',
      'Sentinel-2 patches from Google Earth Engine; CNN for development class, LSTM/GRU for the forecast',
      'Spatial hold-out validation; forecasts always shown with their uncertainty',
    ],
    tags: ['CesiumJS', 'GeoJSON', 'QGIS', 'PyTorch', 'Earth Engine', 'JavaScript'],
    live: 'https://tahasaleemsheikh.github.io/Teralyt/',
    repo: gh('Teralyt'),
  },
  {
    title: 'Urdu Podcast Emotion Analyzer',
    description:
      'Streamlit app that classifies each transcribed podcast clip into one of 11 emotions with a Hugging Face text encoder and a trained head, then plots the emotion trend across the episode.',
    categories: ['ai'],
    kind: 'AI · NLP',
    tags: ['Python', 'PyTorch', 'Transformers', 'Streamlit'],
    repo: gh('urdu-podcast-emotion-app'),
  },
  {
    title: 'Robust CIFAR-10 from 500 Images',
    description:
      'A 567K-parameter Inception-style CNN trained from scratch on 500 images. Ablations of augmentation, Cutout, Mixup/CutMix and weight EMA raised shifted-test accuracy from 20.5% to 27.2%.',
    categories: ['ai'],
    kind: 'Deep Learning',
    tags: ['PyTorch', 'CNN', 'Augmentation', 'Ablations'],
    repo: gh('DLP-ASSIGNMENT-02'),
  },
  {
    title: 'NexusEvents',
    description:
      'Full-stack event management platform with RESTful APIs, CRUD, MongoDB persistence and a responsive React UI built from reusable components and client-side routing.',
    categories: ['web'],
    kind: 'MERN',
    tags: ['React', 'Express', 'MongoDB', 'Mongoose'],
    repo: gh('NexusEvents-MERN-Event-Management-System'),
  },
  {
    title: 'PakTravel AI System',
    description:
      'Travel planner that combines search algorithms, propositional logic, constraint satisfaction, a neural network and K-Means clustering to solve routing and scheduling problems.',
    categories: ['ai'],
    kind: 'AI',
    tags: ['Python', 'Search', 'CSP', 'ANN', 'K-Means'],
    repo: gh('PakTravel-AI-System'),
  },
  {
    title: 'MiniOS Simulator',
    description:
      'Operating system simulator built on fork(), exec() and signals: process scheduling, multitasking, RAM/disk/CPU allocation, user and kernel modes, and 15+ built-in apps.',
    categories: ['systems'],
    kind: 'C++ · Linux',
    tags: ['C++', 'Linux syscalls', 'Scheduling'],
    repo: gh('mini-os-simulator-cpp'),
  },
  {
    title: 'Fashion-MNIST: Backprop from Scratch',
    description:
      'Backpropagation written in NumPy with gradient checking, then systematic comparisons of activations, losses, optimisers and regularisation, tuned with 5-fold cross-validation.',
    categories: ['ai'],
    kind: 'Deep Learning',
    tags: ['NumPy', 'PyTorch', 'Keras', 'Cross-validation'],
    repo: gh('deep-learning-assignment-01-fashion-mnist'),
  },
  {
    title: 'Telco Customer Churn',
    description:
      'End-to-end churn prediction: preprocessing, feature engineering, comparison of several classifiers and evaluation on the Telco Customer Churn dataset.',
    categories: ['ai'],
    kind: 'Machine Learning',
    tags: ['Python', 'scikit-learn', 'Pandas'],
    repo: gh('Telco-Customer-Churn-Prediction'),
  },
  {
    title: 'Game Store',
    description:
      'E-commerce site for games with product listings, search and filters, a shopping cart and checkout, backed by Node.js and SQL Server.',
    categories: ['web'],
    kind: 'Full-Stack',
    tags: ['JavaScript', 'Node.js', 'SQL Server'],
    repo: gh('game-store-website'),
  },
  {
    title: 'University & Blog REST APIs',
    description:
      'Node.js / Express / MongoDB backends with authentication, relationships, search, filtering, pagination and Mongoose populate.',
    categories: ['web'],
    kind: 'Backend',
    tags: ['Node.js', 'Express', 'MongoDB'],
    repo: gh('university-blogging-platform-backend'),
  },
  {
    title: 'Wumpus Logic Agent',
    description:
      'Agent that reasons with propositional logic and resolution to cross a dynamic Wumpus world safely, with real-time visualisation and inference metrics.',
    categories: ['ai'],
    kind: 'AI · Logic',
    tags: ['Python', 'Flask', 'Logic'],
    repo: gh('Dynamic-Wumpus-Logic-Agent-Web-App-'),
  },
  {
    title: 'Sudoku CSP Solver',
    description: 'Solver using backtracking, forward checking, AC-3 arc consistency and the MRV heuristic.',
    categories: ['ai'],
    kind: 'AI · CSP',
    tags: ['Python', 'CSP', 'AC-3'],
    repo: gh('sudoku-csp-solver'),
  },
  {
    title: 'Dynamic Pathfinding Agent',
    description: 'Interactive visualiser for A* and Greedy Best-First Search on a 2D grid where obstacles change as the agent moves.',
    categories: ['ai'],
    kind: 'AI · Search',
    tags: ['Python', 'Pygame', 'A*'],
    repo: gh('Dynamic-Pathfinding-Agent'),
  },
  {
    title: 'Mini Instagram',
    description:
      'Social-network core built on hand-written data structures: linked lists, stacks and queues for users, posts, feeds and follow requests.',
    categories: ['systems'],
    kind: 'C++ · DSA',
    tags: ['C++', 'Data structures'],
    repo: gh('mini-instagram-cpp-datastructures'),
  },
]

/** Repos never shown in the live "recently pushed" feed. */
export const hiddenRepos = new Set(['ClickAllow', 'Supabase-Covert-Recording-System', 'desktop-tutorial', 'Taha-Saleem', 'portfolio'])
