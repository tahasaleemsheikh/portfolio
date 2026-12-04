export type Category = 'web' | 'ai' | 'data' | 'systems'

export type Motif = 'tickets' | 'plots' | 'waves' | 'scatter' | 'graph' | 'terminal' | 'bars' | 'dashboard' | 'grid'
export type Tone = 'ink' | 'accent' | 'forest' | 'navy' | 'sand' | 'plum'

export type Project = {
  slug: string
  title: string
  field: string
  year: string
  categories: Category[]
  summary: string
  points: string[]
  stack: string[]
  cover: { motif: Motif; tone: Tone }
  role?: string
  repo?: string
  live?: string
}

const gh = (name: string) => `https://github.com/tahasaleemsheikh/${name}`

export const categories: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'data', label: 'Data science' },
  { id: 'systems', label: 'Systems' },
]

export const projects: Project[] = [
  {
    slug: 'terralyt',
    title: 'Terralyt',
    field: 'Geospatial · Deep learning',
    year: '2026',
    categories: ['ai', 'data', 'web'],
    role: 'Final-year project · 3D map & ML lead',
    summary:
      'A way for buyers and overseas Pakistanis to inspect a housing society without visiting it: an interactive 3D map of every plot, a Low / Medium / High development rating from satellite imagery, and a 5-year forecast.',
    points: [
      'Built the Three.js 3D map: extruded plots, roads and parks from GeoJSON, three colour layers, and a side panel for each plot.',
      'Preparing a dataset of Sentinel-2 patches (2016–2025) from Google Earth Engine, labelled from built-up % and checked by hand.',
      'Planning a CNN for the development class and an LSTM/GRU for the forecast, validated by holding out whole societies.',
      'Every forecast is shown as a model estimate, with its uncertainty, and plot status comes only from verified records.',
    ],
    stack: ['Three.js', 'JavaScript', 'GeoJSON', 'QGIS', 'Google Earth Engine', 'PyTorch'],
    cover: { motif: 'plots', tone: 'forest' },
    live: 'https://tahasaleemsheikh.github.io/Teralyt/',
    repo: gh('Teralyt'),
  },
  {
    slug: 'complaints',
    title: 'Smart Complaint System',
    field: 'Full-stack · Security',
    year: '2026',
    categories: ['web'],
    summary:
      'A MERN platform for logging and resolving maintenance complaints, with real-time updates, automatic SLA tracking and escalation, audit logs, analytics and scheduled reports.',
    points: [
      'JWT access and refresh tokens with rotation and reuse detection, account lockout, Zod validation and Helmet headers.',
      'Permission-based access control with 13 granular permissions instead of a few broad roles.',
      'Socket.IO pushes status changes to everyone watching a complaint as they happen.',
      '36 automated tests, a GitHub Actions pipeline and Docker Compose; deployed on Vercel.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Docker', 'GitHub Actions'],
    cover: { motif: 'tickets', tone: 'ink' },
    live: 'https://smart-complaint-management-system-six.vercel.app',
    repo: gh('smart-complaint-management-system'),
  },
  {
    slug: 'urdu-emotion',
    title: 'Urdu Podcast Emotion',
    field: 'NLP · Streamlit app',
    year: '2026',
    categories: ['ai', 'data'],
    summary:
      'Upload a transcribed Urdu podcast episode and see how its mood moves: each clip is classified into one of 11 emotions, then summarised over the length of the episode.',
    points: [
      'XLM-RoBERTa encoder with CLS pooling and a trained classification head over 11 emotions, from anger to sympathy.',
      'Emotion share per 5-minute bin and a per-clip timeline, with the predictions downloadable as CSV.',
      'Model weights and encoder cached once per server, so repeat analyses are fast.',
    ],
    stack: ['Python', 'PyTorch', 'Hugging Face', 'Streamlit'],
    cover: { motif: 'waves', tone: 'plum' },
    repo: gh('urdu-podcast-emotion-app'),
  },
  {
    slug: 'cifar',
    title: 'CIFAR-10 from 500 Images',
    field: 'Computer vision · Research',
    year: '2026',
    categories: ['ai', 'data'],
    summary:
      'How far can a small CNN trained from scratch on just 500 images go when the test set is rotated, blurred, noisy and occluded? A controlled set of experiments to find out.',
    points: [
      '567K-parameter Inception-style network trained from scratch; every result is a mean over three seeds.',
      'Ablations of geometric and photometric augmentation, Cutout, Mixup/CutMix, label smoothing and weight EMA.',
      'Shifted-test accuracy rose from 20.5% to 27.2%, and to 27.4% with 8-view test-time augmentation.',
    ],
    stack: ['PyTorch', 'CNNs', 'Augmentation', 'Experiment design'],
    cover: { motif: 'scatter', tone: 'navy' },
    repo: gh('DLP-ASSIGNMENT-02'),
  },
  {
    slug: 'churn',
    title: 'Telco Customer Churn',
    field: 'Data science',
    year: '2025',
    categories: ['data', 'ai'],
    summary: 'Predicting which telecom customers are about to leave, and comparing four models to see which signal is worth acting on.',
    points: [
      'Cleaned the data (TotalCharges type issues, missing values), one-hot encoded and scaled features.',
      'Compared Logistic Regression, Decision Tree, Random Forest and XGBoost.',
      'Evaluated with precision, recall, F1, ROC-AUC, confusion matrices and ROC curves.',
    ],
    stack: ['Python', 'Pandas', 'scikit-learn', 'XGBoost'],
    cover: { motif: 'bars', tone: 'sand' },
    repo: gh('Telco-Customer-Churn-Prediction'),
  },
  {
    slug: 'nexus',
    title: 'NexusEvents',
    field: 'Full-stack · MERN',
    year: '2026',
    categories: ['web'],
    summary: 'An event management platform: create, browse and manage events through a responsive React interface backed by a REST API.',
    points: [
      'Express and Mongoose services for events with full CRUD and persistent storage in MongoDB.',
      'Reusable React components and client-side routing.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    cover: { motif: 'dashboard', tone: 'accent' },
    repo: gh('NexusEvents-MERN-Event-Management-System'),
  },
  {
    slug: 'diabetes',
    title: 'Diabetes Risk Explorer',
    field: 'Data science · Statistics',
    year: '2025',
    categories: ['data', 'ai'],
    summary: 'A Streamlit app that walks from raw data to a personal risk estimate on the Pima Indians Diabetes dataset.',
    points: [
      'EDA with correlation heatmaps, boxplots and scatter plots; descriptive statistics, confidence intervals and normality tests.',
      'Logistic regression with classification report, confusion matrix and ROC/AUC, plus a form for personal predictions.',
    ],
    stack: ['Python', 'Streamlit', 'SciPy', 'scikit-learn', 'Plotly'],
    cover: { motif: 'bars', tone: 'plum' },
    repo: gh('diabetes-risk-females'),
  },
  {
    slug: 'paktravel',
    title: 'PakTravel AI',
    field: 'Classical AI',
    year: '2026',
    categories: ['ai'],
    summary: 'A travel planner that puts five classic AI techniques to work on one problem: getting around Pakistan.',
    points: [
      'Route search with UCS, A* and bidirectional search over a road network.',
      'A propositional-logic legal advisor, CSP bus scheduling with MRV and AC-3, ANN delay prediction and K-Means traveller clusters.',
    ],
    stack: ['Python', 'NetworkX', 'scikit-learn', 'NumPy'],
    cover: { motif: 'graph', tone: 'navy' },
    repo: gh('PakTravel-AI-System'),
  },
  {
    slug: 'minios',
    title: 'MiniOS',
    field: 'Systems · C++',
    year: '2026',
    categories: ['systems'],
    summary: 'An operating system simulator built on real Linux system calls, with its own scheduler, memory accounting and a set of built-in apps.',
    points: [
      'Processes created with fork() and exec(), managed with signals; scheduling and multitasking across simulated cores.',
      'RAM, disk and CPU allocation with user and kernel modes, and 15+ built-in applications.',
    ],
    stack: ['C++', 'Linux', 'System calls'],
    cover: { motif: 'terminal', tone: 'ink' },
    repo: gh('mini-os-simulator-cpp'),
  },
  {
    slug: 'fashion',
    title: 'Backprop from Scratch',
    field: 'Deep learning',
    year: '2026',
    categories: ['ai'],
    summary: 'Neural network training written by hand in NumPy, checked against numerical gradients, then used to compare design choices on Fashion-MNIST.',
    points: [
      'Gradient checking, then comparisons of activations, losses, optimisers and regularisation.',
      'Hyperparameters tuned with 5-fold cross-validation; the test set untouched until the end.',
    ],
    stack: ['NumPy', 'PyTorch', 'Keras'],
    cover: { motif: 'grid', tone: 'sand' },
    repo: gh('deep-learning-assignment-01-fashion-mnist'),
  },
  {
    slug: 'wumpus',
    title: 'Wumpus Logic Agent',
    field: 'AI · Logic',
    year: '2026',
    categories: ['ai'],
    summary: 'An agent that reasons its way through a dynamic Wumpus world using propositional logic and resolution, with live visualisation.',
    points: ['Percepts update a knowledge base; resolution decides which cells are provably safe.'],
    stack: ['Python', 'Flask', 'JavaScript'],
    cover: { motif: 'grid', tone: 'forest' },
    repo: gh('Dynamic-Wumpus-Logic-Agent-Web-App-'),
  },
  {
    slug: 'game-store',
    title: 'Game Store',
    field: 'Full-stack · SQL',
    year: '2025',
    categories: ['web'],
    summary: 'An online store for games with search, filters, a shopping cart and checkout, backed by Node.js and SQL Server.',
    points: ['Product catalogue, cart and checkout served by a Node.js backend on SQL Server.'],
    stack: ['JavaScript', 'Node.js', 'SQL Server'],
    cover: { motif: 'dashboard', tone: 'ink' },
    repo: gh('game-store-website'),
  },
  {
    slug: 'mini-instagram',
    title: 'Mini Instagram',
    field: 'Systems · Data structures',
    year: '2025',
    categories: ['systems'],
    summary: 'The core of a social network built only from hand-written linked lists, stacks and queues.',
    points: ['Users, posts, feeds and follow requests, each backed by the data structure that fits it.'],
    stack: ['C++', 'Data structures'],
    cover: { motif: 'graph', tone: 'accent' },
    repo: gh('mini-instagram-cpp-datastructures'),
  },
]

/** Repos never shown in the live "recently pushed" feed. */
export const hiddenRepos = new Set(['ClickAllow', 'Supabase-Covert-Recording-System', 'desktop-tutorial', 'Taha-Saleem', 'portfolio'])
