export const profile = {
  name: 'Taha Saleem Sheikh',
  first: 'Taha',
  role: 'Software Engineer',
  email: 'taha.saleemsh@gmail.com',
  github: 'https://github.com/tahasaleemsheikh',
  githubUser: 'tahasaleemsheikh',
  linkedin: 'https://www.linkedin.com/in/taha-saleem-sheikh-038b4316b',
  location: 'Pakistan',
  timezone: 'Asia/Karachi',
  status: 'Open to internships & graduate roles',
} as const

export const intro =
  'I’m Taha, a final-year Computer Science student at FAST-NUCES. I build web applications, train and evaluate machine learning models, and analyse data, and I like taking a problem all the way from raw data to a finished product.'

export const now = [
  { k: 'Now', v: 'Terralyt, my final-year project: 3D maps and deep learning for housing societies' },
  { k: 'Before', v: 'Web Development Intern at Agenzo, Jul – Sep 2026' },
  { k: 'Study', v: 'BS Computer Science, FAST-NUCES, class of 2027' },
  { k: 'Focus', v: 'Web development · AI / ML · Data science' },
]

export const about = [
  'I work across three areas that keep meeting in real products: web development, AI / ML and data science.',
  'Web: at Agenzo I built a typed API client, a shared component library and an admin dashboard in React and TypeScript, and I’ve built full-stack apps with Node.js, Express and MongoDB.',
  'AI / ML: an Urdu emotion classifier on XLM-RoBERTa, CNNs trained from scratch on 500 CIFAR-10 images, and a satellite deep-learning model for my final-year project, Terralyt.',
  'Data science: churn models compared from logistic regression to XGBoost, a Streamlit app for exploratory analysis and statistical tests on diabetes data, and a labelled satellite dataset built in Google Earth Engine.',
  'Underneath it all: C++ data structures, an OS simulator on Linux system calls and 100+ solved LeetCode problems.',
]

export type Resume = {
  id: string
  title: string
  focus: string
  file: string
  downloadAs: string
  emphasis: string[]
}

export const resumes: Resume[] = [
  {
    id: 'swe',
    title: 'Software Engineer',
    focus: 'Full-stack · React · Node.js',
    file: './resumes/software-engineer.pdf',
    downloadAs: 'Taha_Saleem_Sheikh_Software_Engineer.pdf',
    emphasis: ['The Agenzo internship in full', 'Smart Complaint system, NexusEvents, Terralyt', 'Testing, security and CI/CD'],
  },
  {
    id: 'ml',
    title: 'AI / ML Engineer',
    focus: 'Deep learning · PyTorch · NLP',
    file: './resumes/ai-ml-engineer.pdf',
    downloadAs: 'Taha_Saleem_Sheikh_AI_ML_Engineer.pdf',
    emphasis: ['Terralyt’s satellite deep-learning pipeline', 'XLM-RoBERTa emotion classifier', 'CNN ablations under distribution shift'],
  },
  {
    id: 'ds',
    title: 'Data Scientist',
    focus: 'Analysis · Statistics · Modelling',
    file: './resumes/data-scientist.pdf',
    downloadAs: 'Taha_Saleem_Sheikh_Data_Scientist.pdf',
    emphasis: ['Churn modelling and model comparison', 'EDA and statistical testing in Streamlit', 'Experiment design and evaluation'],
  },
]
