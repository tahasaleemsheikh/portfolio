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
  'I’m Taha, a final-year Computer Science student at FAST-NUCES. I like owning a feature from end to end: the interface, the API behind it, the model it calls and the tests that keep it honest.'

export const now = [
  { k: 'Now', v: 'Terralyt, my final-year project: 3D maps and deep learning for housing societies' },
  { k: 'Before', v: 'Web Development Intern at Agenzo, Jul – Sep 2026' },
  { k: 'Study', v: 'BS Computer Science, FAST-NUCES, class of 2027' },
  { k: 'Focus', v: 'Full-stack web · Machine learning · Systems' },
]

export const about = [
  'Most of my work sits where the web meets data. At Agenzo I built the parts of a product that users never see directly: a typed API client, a shared component library and the dashboard wiring between them.',
  'On the machine learning side I’ve trained CNNs from scratch on 500 images, built an Urdu emotion classifier on XLM-RoBERTa, and I’m now preparing satellite data for my final-year project.',
  'I also enjoy lower-level work: an operating system simulator built on Linux system calls, data structures written by hand in C++, and 100+ solved LeetCode problems.',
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
