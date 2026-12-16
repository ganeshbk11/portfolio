export const SITE_META = {
  name: 'Ganesh',
  roleLabel: 'BACKEND DEVELOPER',
  tagline: 'Backend dev building practical solutions to real-world problems.',
  email: 'kallureganesh096@gmail.com',
  backgroundVideoSrc: '/bg.mp4',
};

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
];

export const NAV_CTA = {
  label: 'Say hi',
  href: '#contact',
};

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/ganeshbk11' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ganeshkallure' },
  { label: 'X', href: 'https://x.com/GaneshKallure1' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/ganesh_kallure01/' },
  // TODO: add your Medium username URL when ready
  { label: 'Medium', href: 'https://medium.com' },
];

export const SKILLS = [
  'Backend',
  'APIs',
  'Python',
  'SQL',
  'Docker',
  'Git',
];

export const PROJECTS_SECTION = {
  id: 'projects',
  heading: "Things I've made",
  allFilterLabel: 'All',
  githubButtonLabel: 'GitHub',
  visitButtonLabel: 'Visit',
  liveBadgeLabel: 'LIVE',
};

export const PROJECTS = [
  {
    title: 'Vault',
    year: 2026,
    description:
      'A password manager that encrypts everything in your browser and syncs it across devices through a private GitHub repo.',
    tags: ['JavaScript', 'Web Crypto API', 'AES-256-GCM', 'GitHub API'],
    filters: ['Security', 'JavaScript'],
    github: 'https://github.com/ganeshbk11/vault-app',
    live: '',
    image: '',
  },
  {
    title: 'GitHub Activity Tracker',
    year: 2026,
    description:
      'A Python script that tracks your GitHub activity and emails you a weekly summary of recent contributions.',
    tags: ['Python', 'GitHub API', 'Gmail SMTP', 'Automation'],
    filters: ['Python', 'Automation'],
    // TODO: add GitHub repo URL
    github: '',
    live: '',
    image: '',
  },
  {
    title: 'Fine Print',
    year: 2026,
    description:
      'A multi-agent AI system that reviews legal contracts, flags unfair clauses under Indian law, and suggests fair counter-clauses in plain English.',
    tags: ['Python', 'Google ADK', 'Gemini', 'RAG', 'Multi-Agent'],
    filters: ['Agentic AI', 'RAG', 'Python'],
    // TODO: add GitHub repo URL
    github: '',
    live: '',
    image: '',
  },
];

export const EXPERIENCE_SECTION = {
  id: 'experience',
  label: 'TIMELINE',
  heading: 'Experience',
};

export const EXPERIENCE = [
  {
    role: 'Backend Developer',
    company: 'Rozzbazzar',
    dates: 'Nov 2026 – Present',
    points: [
      'Built and maintained core backend features and production services.',
      'Designed RESTful APIs and data workflows to support platform operations.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Scalant',
    dates: 'Jun 2026 – Sep 2026',
    points: [
      'Developed core backend modules and server-side logic.',
      'Collaborated on API integration and database operations.',
    ],
  },
];

export const ABOUT_SECTION = {
  id: 'about',
  label: 'PROFILE',
  heading: 'About',
  toolboxHeading: 'Toolbox',
  resumeButtonLabel: 'Download Resume',
};

export const ABOUT = {
  bio: "I'm a Computer Engineering student and backend developer interested in building practical solutions to real-world problems. I enjoy working with APIs, databases, and AI-powered systems, and I'm constantly exploring ways to turn ideas into useful products.",
  resumeUrl: '/resume.pdf',
  toolbox: [
    {
      category: 'Languages',
      items: ['Python', 'Java', 'JavaScript', 'SQL'],
    },
    {
      category: 'Backend',
      items: ['FastAPI', 'REST APIs', 'SQLAlchemy', 'Pydantic'],
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'Neo4j', 'ChromaDB'],
    },
    {
      category: 'AI & Automation',
      items: ['LLMs', 'RAG', 'Agentic AI', 'Google ADK', 'Gemini'],
    },
    {
      category: 'Tools & Platforms',
      items: ['Git', 'GitHub', 'Docker', 'Postman', 'Vercel'],
    },
  ],
};

export const CONTACT_SECTION = {
  id: 'contact',
  label: 'CONTACT',
  heading: "Let's build something together",
  subtitle:
    'Based in Pune, India — open to backend and AI engineering roles or collaborations.',
  copyLabel: 'Copy email',
  copiedLabel: 'Copied',
  resumeButtonLabel: 'Download Resume',
  footerLeft: '© 2026 Ganesh Kallure',
  footerRight: 'Built with React & Tailwind · Pune, IST',
};

export const CONTACT = {
  email: 'kallureganesh096@gmail.com',
  location: 'Pune, India',
  resumeUrl: '/resume.pdf',
  socials: [
    { label: 'GitHub', url: 'https://github.com/ganeshbk11' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/ganeshkallure' },
    { label: 'X', url: 'https://x.com/GaneshKallure1' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/ganesh_kallure01/' },
    { label: 'Medium', url: '' },
  ],
};
