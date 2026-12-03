const toPublicPath = (path: string) => path.slice('/public'.length);
const athleticsMedia = new Set(Object.keys(import.meta.glob('/public/assets/images/athletics/*.{webp,svg,png,jpg}')).map(toPublicPath));
const projectMedia = new Set(Object.keys(import.meta.glob('/public/assets/images/projects/*.{webp,svg,png,jpg}')).map(toPublicPath));
const certificateMedia = new Set(Object.keys(import.meta.glob('/public/assets/images/certificates/*.{webp,svg,png,jpg}')).map(toPublicPath));

// Resolve a media path given without extension: prefer .webp, then other formats; '' when no file exists.
const resolveMedia = (set: Set<string>, base: string) => {
  for (const ext of ['.webp', '.svg', '.png', '.jpg']) {
    const candidate = `${base}${ext}`;
    if (set.has(candidate)) return candidate;
  }
  return '';
};
export const personalInfo = {
  name: {
    first: 'SHIVAM',
    middle: 'RAGHUNATH',
    last: 'PATIL',
  },
  title: 'Computer Science & Engineering Diploma Student',
  headline: "I build intelligent systems for a world that never stops evolving.",
  subHeadline: 'Developer. Student. Athlete. Builder.',
  education: 'Second-year Diploma in Computer Science and Engineering (Polytechnic), MIT World Peace University, Pune',
  location: 'Panvel, Maharashtra, India',
  email: 'patilshivam975@gmail.com',
  github: 'https://github.com/shivampatil6393',
  linkedin: 'https://www.linkedin.com/in/shivam-patil-575023311',
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Software Development',
    'Cybersecurity',
    'Cloud Computing',
  ],
  sports: 'Competitive javelin throw athlete',
  availability: 'Available for internships and collaborations',
};

export const aboutCopy = `I’m a second-year Computer Science and Engineering diploma student at MIT World Peace University, Pune. Alongside my studies, I develop practical AI applications and software projects and compete in javelin throw at the state level.`;

export const projects = [
  {
    id: 'vidyaverse-ai',
    number: '01',
    title: 'VidyaVerse AI',
    tagline: "An AI teaching assistant project exploring multilingual interaction in a digital classroom.",
    description: "The project explores how learners might ask questions and receive explanations in their preferred language.",
    focus: ["AI-assisted learning","Multilingual interaction","Digital classroom"],
    github: 'https://github.com/shivampatil6393',
    live: null,
    thumbnail: resolveMedia(projectMedia, '/assets/images/projects/vidyaverse-thumb'),
    images: [
      '/assets/images/projects/vidyaverse-1',
      '/assets/images/projects/vidyaverse-2',
      '/assets/images/projects/vidyaverse-3',
    ].map(base => resolveMedia(projectMedia, base)).filter(Boolean),
    featured: true,
  },
  {
    id: 'fruitvision-ai',
    number: '02',
    title: 'FruitVision AI',
    tagline: "A computer vision project focused on fruit classification and detection.",
    description: "The project explores two related tasks: identifying the type of fruit shown in an image and locating fruit within the image.",
    focus: ["Image classification","Object detection"],
    github: 'https://github.com/shivampatil6393',
    live: null,
    thumbnail: resolveMedia(projectMedia, '/assets/images/projects/fruitvision-thumb'),
    images: [
      '/assets/images/projects/fruitvision-1',
      '/assets/images/projects/fruitvision-2',
    ].map(base => resolveMedia(projectMedia, base)).filter(Boolean),
    featured: true,
  },
  {
    id: 'vayuguard-ai',
    number: '03',
    title: 'VayuGuard AI',
    tagline: "An AI project focused on air quality and pollution awareness.",
    description: "The project explores how a clean-air assistant could make air quality information easier to understand.",
    focus: ["Air quality","Environmental awareness"],
    github: 'https://github.com/shivampatil6393',
    live: null,
    thumbnail: resolveMedia(projectMedia, '/assets/images/projects/vayuguard-thumb'),
    images: [
      '/assets/images/projects/vayuguard-1',
      '/assets/images/projects/vayuguard-2',
    ].map(base => resolveMedia(projectMedia, base)).filter(Boolean),
    featured: true,
  },
  {
    id: 'shipsync',
    number: '04',
    title: 'ShipSync',
    tagline: "A project focused on collaboration around individual shipments.",
    description: "The project explores organizing shipment documents and milestones in a shared workspace.",
    focus: ["Shipment collaboration","Document organization","Milestone tracking"],
    github: 'https://github.com/shivampatil6393',
    live: null,
    thumbnail: resolveMedia(projectMedia, '/assets/images/projects/shipsync-thumb'),
    images: [
      '/assets/images/projects/shipsync-1',
      '/assets/images/projects/shipsync-2',
    ].map(base => resolveMedia(projectMedia, base)).filter(Boolean),
    featured: false,
  },
  {
    id: 'translator-pro',
    number: '05',
    title: 'Translator Pro',
    tagline: "A multilingual translation application project.",
    description: "The project explores a translation workflow that combines language detection, voice input, and spoken output.",
    focus: ["Translation","Language detection","Speech interfaces"],
    github: 'https://github.com/shivampatil6393/translator-pro',
    live: 'https://translator-pro-28jm.onrender.com',
    thumbnail: resolveMedia(projectMedia, '/assets/images/projects/translator-thumb'),
    images: [
      '/assets/images/projects/translator-1',
      '/assets/images/projects/translator-2',
    ].map(base => resolveMedia(projectMedia, base)).filter(Boolean),
    featured: true,
  },
  {
    id: 'rulebot-ai',
    number: '06',
    title: 'RuleBot AI',
    tagline: "A project exploring rule-based chatbots.",
    description: "The project focuses on how predefined rules can guide a chatbot’s responses to messages.",
    focus: ["Rule-based chat","Conversation design"],
    github: 'https://github.com/shivampatil6393',
    live: null,
    thumbnail: resolveMedia(projectMedia, '/assets/images/projects/rulebot-thumb'),
    images: [
      '/assets/images/projects/rulebot-1',
    ].map(base => resolveMedia(projectMedia, base)).filter(Boolean),
    featured: false,
  },
  {
    id: 'nexora-ai',
    number: '07',
    title: 'NEXORA AI',
    tagline: "An exploratory concept for an AI-assisted enterprise workspace.",
    description: "The concept considers how AI agents, shared knowledge, and automation could fit into one workspace.",
    focus: ["AI agents","Knowledge management","Workflow automation"],
    github: 'https://github.com/shivampatil6393',
    live: null,
    thumbnail: resolveMedia(projectMedia, '/assets/images/projects/nexora-thumb'),
    images: [
      '/assets/images/projects/nexora-1',
      '/assets/images/projects/nexora-2',
    ].map(base => resolveMedia(projectMedia, base)).filter(Boolean),
    featured: true,
  },
  {
    id: 'ai-autocorrect-pro',
    number: '08',
    title: 'AI Autocorrect Pro',
    tagline: "An AI-assisted writing improvement project.",
    description: "The project explores using AI to suggest corrections and improvements to written text.",
    focus: ["Writing assistance","Text correction"],
    github: 'https://github.com/shivampatil6393',
    live: null,
    thumbnail: resolveMedia(projectMedia, '/assets/images/projects/autocorrect-thumb'),
    images: [
      '/assets/images/projects/autocorrect-1',
    ].map(base => resolveMedia(projectMedia, base)).filter(Boolean),
    featured: false,
  },
];

export const skills = {
  programming: [
    { name: 'Python' },
    { name: 'C' },
    { name: 'C++' },
    { name: 'Java' },
    { name: 'JavaScript' },
    { name: 'TypeScript' },
    { name: 'HTML' },
    { name: 'CSS' },
  ],
  aiMl: [
    { name: 'TensorFlow' },
    { name: 'PyTorch' },
    { name: 'CNN' },
    { name: 'YOLO' },
    { name: 'OpenCV' },
    { name: 'Generative AI' },
    { name: 'Prompt Engineering' },
    { name: 'AI API Integration' },
    { name: 'RAG Pipelines' },
    { name: 'LLM Fine-tuning' },
  ],
  frameworks: [
    { name: 'Flask' },
    { name: 'FastAPI' },
    { name: 'React' },
    { name: 'Vite' },
    { name: 'Streamlit' },
    { name: 'Next.js' },
    { name: 'Node.js/Express' },
  ],
  databases: [
    { name: 'SQLite' },
    { name: 'PostgreSQL' },
    { name: 'SQL' },
    { name: 'Redis' },
    { name: 'MongoDB' },
    { name: 'pgvector' },
  ],
  developerTools: [
    { name: 'Git' },
    { name: 'GitHub' },
    { name: 'VS Code' },
    { name: 'Docker' },
    { name: 'Linux' },
    { name: 'Ollama' },
    { name: 'CI/CD (GitHub Actions)' },
    { name: 'Postman' },
  ],
  cloudDeployment: [
    { name: 'Render' },
    { name: 'GitHub Pages' },
    { name: 'Vercel' },
    { name: 'Docker Deployment' },
    { name: 'AWS Basics' },
    { name: 'GCP Basics' },
  ],
};

export const education = [
  {
    id: 'mit-wpu',
    institution: 'MIT World Peace University, Pune',
    degree: 'Diploma in Computer Science and Engineering (Polytechnic)',
    year: 'Second Year',
    period: 'July 2025 – Present',
    description: 'Developing practical AI applications and software projects alongside academics.',
    achievements: [`Interests: ${personalInfo.interests.join(', ')}.`],
  },
  {
    id: 'dps-panvel',
    institution: 'Delhi Public School, Panvel',
    degree: 'Secondary Education (Class 10)',
    year: undefined,
    period: 'Completed in 2025',
    result: '82.4%',
    description: 'Former school football goalkeeper.',
    achievements: [],
  },
];

type Internship = {
  id: string; company: string; role: string; period: string; location: string;
  description: string; achievements: string[]; technologies: string[];
};

type Certification = {
  id: string;
  title: string;
  issuer: string;
  image?: string;
};

// Publish only experience and credentials confirmed by the portfolio owner.
export const internships: Internship[] = [];
export const certifications: Certification[] = [
  { id: 'hp-life-data-science', issuer: 'HP LIFE', title: 'Data Science & Analytics' },
  { id: 'hp-life-cybersecurity', issuer: 'HP LIFE', title: 'Cybersecurity Awareness' },
  { id: 'nsdc-generative-ai', issuer: 'NSDC', title: 'Generative AI' },
  { id: 'nsdc-aiml', issuer: 'NSDC', title: 'Artificial Intelligence and Machine Learning' },
  { id: 'forage-cybersecurity', issuer: 'Forage', title: 'Cybersecurity Analyst' },
  { id: 'forage-solutions-architecture', issuer: 'Forage', title: 'Solutions Architecture' },
].map(cert => ({
  ...cert,
  image: resolveMedia(certificateMedia, `/assets/images/certificates/${cert.id}`) || undefined,
}));

export const athletics = {
  sport: 'Javelin Throw',
  level: 'State-level athletics participation',
  philosophy: 'I compete in javelin throw and balance competitive sports with my engineering education.',
  images: [
    '/assets/images/athletics/javelin-1',
    '/assets/images/athletics/javelin-2',
    '/assets/images/athletics/javelin-3',
    '/assets/images/athletics/javelin-4',
    '/assets/images/athletics/javelin-5',
    '/assets/images/athletics/javelin-6',
    '/assets/images/athletics/training-1',
    '/assets/images/athletics/training-2',
    '/assets/images/athletics/competition-1',
  ].map(base => resolveMedia(athleticsMedia, base)).filter(Boolean),
};

export const process = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the problem space deeply. Listen to stakeholders, observe users, and identify the core challenge beneath the surface symptoms. Ask why until the real problem emerges.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Research',
    description: 'Explore existing solutions, technical approaches, and domain knowledge. Study academic papers, analyze competitors, and evaluate technologies. Build a foundation of evidence to inform design decisions.',
    icon: 'book-open',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Translate insights into tangible concepts. Create architecture diagrams, user flows, wireframes, and prototypes. Iterate rapidly with feedback. Design for the happy path, then stress-test edge cases.',
    icon: 'pen-tool',
  },
  {
    number: '04',
    title: 'Engineer',
    description: 'Build with craft and rigor. Write clean, tested, maintainable code. Choose the right tools for the job, not the trendiest. Optimize for readability first, performance when measured. Deploy with confidence.',
    icon: 'code',
  },
  {
    number: '05',
    title: 'Improve',
    description: 'Measure real-world impact. Collect metrics, listen to users, and identify friction. Refactor, optimize, and extend. The best systems evolve continuously — treat every release as a hypothesis to validate.',
    icon: 'trending-up',
  },
];

const resumePdf = Object.keys(import.meta.glob('/public/assets/resume/shivam-patil-resume.pdf')).length > 0;

export const contact = {
  headline: 'Have an idea?',
  subHeadline: "Let's build something extraordinary.",
  email: 'patilshivam975@gmail.com',
  github: 'https://github.com/shivampatil6393',
  linkedin: 'https://www.linkedin.com/in/shivam-patil-575023311',
  hasResume: resumePdf,
  resumeUrl: resumePdf ? '/assets/resume/shivam-patil-resume.pdf' : `mailto:${personalInfo.email}?subject=Resume%20request`,
};