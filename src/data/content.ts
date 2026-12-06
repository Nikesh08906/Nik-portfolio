/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to change any text, project, stat, milestone or link.
 *  Anything still marked `TODO` needs your real details.
 *  Links whose value starts with "TODO" are hidden automatically on the site.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type IconKey =
  | 'python'
  | 'typescript'
  | 'javascript'
  | 'html'
  | 'css'
  | 'cplusplus'
  | 'sql'
  | 'react'
  | 'nextjs'
  | 'tailwind'
  | 'threejs'
  | 'framer'
  | 'gsap'
  | 'vite'
  | 'nodejs'
  | 'express'
  | 'fastapi'
  | 'flask'
  | 'postgresql'
  | 'mongodb'
  | 'firebase'
  | 'mediapipe'
  | 'opencv'
  | 'pytorch'
  | 'tensorflow'
  | 'scikitlearn'
  | 'numpy'
  | 'pandas'
  | 'huggingface'
  | 'langchain'
  | 'git'
  | 'github'
  | 'docker'
  | 'vercel'
  | 'figma'
  | 'linux'
  | 'postman';

export interface Social {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'youtube' | 'email';
}

export interface PipelineStep {
  label: string;
  /** small mono caption under the box */
  detail: string;
}

export interface FeaturedProject {
  id: string;
  category: string;
  title: string;
  problem: string;
  pipeline: PipelineStep[];
  outcomes: { value: string; label: string }[];
  tech: string[];
  github: string;
  demo: string;
}

export interface MiniProject {
  title: string;
  description: string;
  tags: string[];
  /** optional image in /public/projects, e.g. "/projects/foo.webp" */
  image?: string;
  /** optional short muted loop in /public/projects, e.g. "/projects/foo.mp4" */
  video?: string;
  github: string;
  demo: string;
}

export interface Milestone {
  date: string;
  title: string;
  description: string;
}

/** True for any value you haven't filled in yet. */
export const isTodo = (value: string | undefined | null): boolean =>
  !value || value.trim().toUpperCase().startsWith('TODO');

// ─── PROFILE ────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sri Nikesh',
  firstName: 'Sri',
  lastName: 'Nikesh',
  title: 'AI & Full Stack Developer', // TODO: confirm your title
  city: 'TODO: City', // TODO: your city
  country: 'India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  status: 'Open to work', // TODO: e.g. "Student at X", "Open to work", "Freelance"
  pitch: 'I build AI tools you can control with your hands.', // TODO: confirm
  bio: 'TODO: 2–3 lines about you — what you study or do, what you love building, and what you want to work on next.',
  email: 'TODO: you@example.com',
  resume: '/resume.pdf', // TODO: drop your résumé at public/resume.pdf
  siteUrl: 'TODO: https://your-domain.vercel.app', // TODO: your live URL (until then Vercel's production URL is used)
  sourceUrl: 'https://github.com/Nikesh08906/Nik-portfolio',
  /** Formspree form id (the part after formspree.io/f/). Leave TODO to use a mailto: fallback. */
  formspreeId: 'TODO: formspree id',
};

export const heroChips = ['Python', 'TypeScript', 'React', 'MediaPipe', 'Three.js']; // TODO: confirm

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/Nikesh08906', icon: 'github' }, // TODO: confirm
  { label: 'LinkedIn', href: 'TODO: https://www.linkedin.com/in/your-handle', icon: 'linkedin' },
  { label: 'YouTube', href: 'https://www.youtube.com/@petlove113', icon: 'youtube' },
];

/** Search results and link previews (the preview image is public/og.png: see scripts/make-og.mjs). */
export const seo = {
  title: `${profile.name} — ${profile.title}`,
  description:
    'Portfolio of Sri Nikesh, an AI and full stack developer who builds AI tools you can control with your hands. Selected work: Naniksa, AHAL AI and more.',
  ogImageAlt: 'Sri Nikesh, AI & Full Stack Developer: I build AI tools you can control with your hands.',
  locale: 'en_IN',
};

// ─── NAV ────────────────────────────────────────────────────────────────────

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'toolbox', label: 'Toolbox' },
  { id: 'contact', label: 'Contact' },
] as const;

// ─── STATS ──────────────────────────────────────────────────────────────────

export const stats: { value: number; suffix?: string; label: string }[] = [
  { value: 4, suffix: '+', label: 'AI projects built' }, // TODO: confirm
  { value: 2, label: 'Hackathons in Dec 2026' }, // TODO: confirm
  { value: 21, label: 'Hand landmarks tracked live in Naniksa' },
  { value: 1, label: 'Laptop you can drive without touching it' },
];

// ─── FEATURED WORK ──────────────────────────────────────────────────────────

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'naniksa',
    category: 'Computer vision · HCI',
    title: 'Naniksa',
    problem: 'Control a laptop without touching it — using only hand gestures seen through the webcam.',
    pipeline: [
      { label: 'Webcam', detail: 'live video frames' },
      { label: 'MediaPipe Hands', detail: '21 landmarks / hand' },
      { label: 'Gesture classifier', detail: 'pinch · palm · swipe' },
      { label: 'OS actions', detail: 'cursor · click · scroll' },
    ],
    outcomes: [
      { value: 'TODO', label: 'gestures supported' }, // TODO: e.g. "6"
      { value: 'TODO', label: 'average FPS on a laptop CPU' }, // TODO: e.g. "30"
      { value: '0', label: 'extra hardware needed' },
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe'], // TODO: confirm, e.g. add PyAutoGUI
    github: 'TODO: https://github.com/Nikesh08906/naniksa',
    demo: 'TODO: demo video link',
  },
  {
    id: 'ahal-ai',
    category: 'TODO: category, e.g. "AI assistant"',
    title: 'AHAL AI',
    problem: 'TODO: the one-line problem AHAL AI solves.',
    pipeline: [
      { label: 'TODO: input', detail: 'TODO' },
      { label: 'TODO: model', detail: 'TODO' },
      { label: 'TODO: output', detail: 'TODO' },
    ],
    outcomes: [{ value: 'TODO', label: 'TODO: a result or metric' }],
    tech: ['TODO: stack'],
    github: 'TODO: GitHub link',
    demo: 'TODO: live demo link',
  },
  {
    id: 'innodata',
    category: 'Hackathon · Visual Task Factory track',
    title: 'Innodata AI Hackathon 2026',
    problem: 'TODO: the problem your team tackled in the Visual Task Factory track.',
    pipeline: [
      { label: 'TODO: input', detail: 'TODO' },
      { label: 'TODO: processing', detail: 'TODO' },
      { label: 'TODO: output', detail: 'TODO' },
    ],
    outcomes: [{ value: 'TODO', label: 'TODO: placement, score or result' }],
    tech: ['TODO: stack'],
    github: 'TODO: GitHub link',
    demo: 'TODO: live demo link',
  },
];

// ─── MORE PROJECTS ──────────────────────────────────────────────────────────

export const moreProjects: MiniProject[] = [
  {
    title: 'This portfolio',
    description: 'A portfolio you can scroll and click with hand gestures, running fully in the browser.',
    tags: ['React', 'Three.js', 'MediaPipe'],
    github: 'https://github.com/Nikesh08906/Nik-portfolio',
    demo: 'TODO: live link',
  },
  {
    title: 'TODO: project name',
    description: 'TODO: one line on what it does.',
    tags: ['TODO'],
    github: 'TODO',
    demo: 'TODO',
  },
  {
    title: 'TODO: project name',
    description: 'TODO: one line on what it does.',
    tags: ['TODO'],
    github: 'TODO',
    demo: 'TODO',
  },
];

// ─── JOURNEY ────────────────────────────────────────────────────────────────

export const milestones: Milestone[] = [
  {
    date: 'TODO: year',
    title: 'TODO: where it started',
    description: 'TODO: e.g. first line of code, first project.',
  },
  {
    date: 'TODO: year',
    title: 'Built Naniksa',
    description: 'Gesture control for a laptop, from webcam to OS actions.',
  }, // TODO: year
  { date: 'TODO: year', title: 'Built AHAL AI', description: 'TODO: one line.' },
  { date: '2026', title: 'Innodata AI Hackathon', description: 'Visual Task Factory track.' }, // TODO: month
  {
    date: 'Dec 2026',
    title: 'HackerRank Orchestrate',
    description: 'TODO: one line on what you built or learned.',
  },
];

export const nextMilestone = {
  title: 'Next →',
  description: 'Looking for my next team. Let’s build something people can feel.', // TODO: confirm
};

// ─── TOOLBOX ────────────────────────────────────────────────────────────────
// TODO: prune each group to what you actually use.

export const toolbox: { group: string; skills: { name: string; icon?: IconKey }[] }[] = [
  {
    group: 'Languages',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'SQL', icon: 'sql' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
    ],
  },
  {
    group: 'Frontend',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Three.js', icon: 'threejs' },
      { name: 'Framer Motion', icon: 'framer' },
      { name: 'GSAP', icon: 'gsap' },
    ],
  },
  {
    group: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Flask', icon: 'flask' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'PostgreSQL', icon: 'postgresql' },
    ],
  },
  {
    group: 'AI & ML',
    skills: [
      { name: 'MediaPipe', icon: 'mediapipe' },
      { name: 'OpenCV', icon: 'opencv' },
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'scikit-learn', icon: 'scikitlearn' },
      { name: 'NumPy', icon: 'numpy' },
      { name: 'Hugging Face', icon: 'huggingface' },
    ],
  },
  {
    group: 'Tools',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Figma', icon: 'figma' },
      { name: 'Linux', icon: 'linux' },
    ],
  },
];
