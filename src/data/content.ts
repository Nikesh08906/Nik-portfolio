/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE GESTURE LAB: ALL SITE CONTENT LIVES HERE.
 *  Edit this file to change any text, number, project, milestone or link.
 *  Search for "TODO" to find what still needs your real details.
 *  A link whose value starts with "TODO" is never rendered as a link.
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

/** True for any value you haven't filled in yet. */
export const isTodo = (value: string | undefined | null): boolean =>
  !value || value.trim().toUpperCase().startsWith('TODO');

// ─── PROFILE ────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sri Nikesh',
  firstName: 'Sri',
  lastName: 'Nikesh',
  initials: 'SN',
  title: 'AI Engineer & Full Stack Developer', // TODO: confirm your title
  city: 'TODO: City', // TODO: your city
  country: 'India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  status: 'Open to work', // TODO: e.g. "Student at X" or "Open to work"
  available: true, // drives the green "available" dot in the dock
  heroLine: 'I build software you control with your hands.', // ≤10 words. TODO: confirm
  subLine:
    'TODO: one sentence on what you do and for whom, e.g. "AI engineer turning webcams, models and browsers into tools people can feel."',
  email: 'TODO: you@example.com',
  resume: '/resume.pdf', // TODO: put your résumé at public/resume.pdf
  siteUrl: 'TODO: https://your-domain.vercel.app', // until set, a Vercel build uses its production URL
  sourceUrl: 'https://github.com/Nikesh08906/Nik-portfolio',
};

export const heroChips = ['Python', 'TypeScript', 'React', 'MediaPipe', 'Three.js']; // TODO: confirm

export interface Social {
  label: string;
  handle: string;
  href: string;
  icon: 'github' | 'linkedin' | 'youtube';
}

export const socials: Social[] = [
  { label: 'GitHub', handle: '@Nikesh08906', href: 'https://github.com/Nikesh08906', icon: 'github' },
  {
    label: 'LinkedIn',
    handle: 'TODO: your handle',
    href: 'TODO: https://www.linkedin.com/in/your-handle',
    icon: 'linkedin',
  },
  { label: 'YouTube', handle: '@petlove113', href: 'https://www.youtube.com/@petlove113', icon: 'youtube' },
];

/** Search results and link previews (the preview image is public/og.png: see scripts/make-og.mjs). */
export const seo = {
  title: `${profile.name} — ${profile.title}`,
  description:
    'Sri Nikesh builds software you control with your hands: gesture-driven AI tools like Naniksa, plus AHAL AI and hackathon work. Step into the Gesture Lab.',
  ogImageAlt: `${profile.name}, ${profile.title}: ${profile.heroLine}`,
  locale: 'en_IN',
};

// ─── NAVIGATION ─────────────────────────────────────────────────────────────

/** The floating dock (and the mobile menu). `id` is the section's element id. */
export const navLinks = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;

// ─── HERO ───────────────────────────────────────────────────────────────────

export const heroHint = 'Click the lamp · drag the mug · wave at the camera';

/** What the monitor on the bench types out, as code. Keep lines short (they wrap on small monitors). */
export const terminalIntro = [
  'const me = {',
  "  name: 'Sri Nikesh',",
  "  builds: 'software you control by hand',",
  "  stack: ['Python', 'TS', 'MediaPipe'],",
  '};',
];

// ─── 02 STATS ───────────────────────────────────────────────────────────────

export const stats: { value: number; suffix?: string; label: string }[] = [
  { value: 4, suffix: '+', label: 'AI projects built' }, // TODO: confirm
  { value: 2, label: 'Hackathons in Dec 2026' }, // TODO: confirm
  { value: 21, label: 'Hand landmarks Naniksa tracks per frame' },
  { value: 0, label: 'Extra hardware needed to drive a laptop by hand' },
];

// ─── 03 SELECTED WORK ───────────────────────────────────────────────────────

export interface CaseStudy {
  id: string;
  /** small label, e.g. "Computer vision" */
  category: string;
  /** the project's name */
  name: string;
  /** an outcome, a human benefit, not a feature name */
  title: string;
  /** one line: the problem */
  problem: string;
  /** each step lights up in turn; `detail` is the small mono caption */
  pipeline: { label: string; detail: string }[];
  /** two big numbers */
  metrics: { value: string; unit?: string; label: string }[];
  tags: string[];
  github: string;
  live: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'naniksa',
    category: 'Computer vision · HCI',
    name: 'Naniksa',
    title: 'Run your laptop without touching it.',
    problem: 'Mouse and trackpad are the only way in. Naniksa reads your hand through the webcam instead.',
    pipeline: [
      { label: 'Webcam', detail: 'live frames' },
      { label: 'MediaPipe', detail: '21 landmarks' },
      { label: 'Gesture classifier', detail: 'pinch · palm · swipe' },
      { label: 'Smoothing', detail: 'jitter filter' },
      { label: 'OS action', detail: 'cursor · click · scroll' },
    ],
    metrics: [
      { value: 'TODO', label: 'gestures supported' }, // TODO: e.g. "6"
      { value: 'TODO', unit: 'ms', label: 'hand-to-action latency' }, // TODO: e.g. "45"
    ],
    tags: ['Python', 'OpenCV', 'MediaPipe'], // TODO: confirm, e.g. add PyAutoGUI
    github: 'TODO: https://github.com/Nikesh08906/naniksa',
    live: 'TODO: demo video link',
  },
  {
    id: 'ahal-ai',
    category: 'TODO: category, e.g. "AI assistant"',
    name: 'AHAL AI',
    title: 'TODO: the outcome for its users, e.g. "Answers in seconds, not searches."',
    problem: 'TODO: the one-line problem AHAL AI solves.',
    pipeline: [
      { label: 'TODO: input', detail: 'TODO' },
      { label: 'TODO: model', detail: 'TODO' },
      { label: 'TODO: output', detail: 'TODO' },
    ],
    metrics: [
      { value: 'TODO', label: 'TODO: a result' },
      { value: 'TODO', label: 'TODO: a second result' },
    ],
    tags: ['TODO: stack'],
    github: 'TODO: GitHub link',
    live: 'TODO: live link',
  },
  {
    id: 'visual-task-factory',
    category: 'Hackathon · Innodata AI Hackathon 2026',
    name: 'Visual Task Factory',
    title: 'TODO: the outcome, e.g. "Turns screenshots into ready-to-run tasks."',
    problem: 'TODO: the problem your team tackled in the Visual Task Factory track.',
    pipeline: [
      { label: 'TODO: input', detail: 'TODO' },
      { label: 'TODO: processing', detail: 'TODO' },
      { label: 'TODO: output', detail: 'TODO' },
    ],
    metrics: [
      { value: 'TODO', label: 'TODO: placement or score' },
      { value: 'TODO', label: 'TODO: a second result' },
    ],
    tags: ['TODO: stack'],
    github: 'TODO: GitHub link',
    live: 'TODO: live link',
  },
];

// ─── 04 PROJECTS ────────────────────────────────────────────────────────────

/** One line of the live demo. `delay` is the pause (ms) before it appears. */
export type DemoLine =
  | { kind: 'cmd'; text: string; delay?: number }
  | { kind: 'out'; text: string; tone?: 'ok' | 'muted' | 'accent'; delay?: number }
  | { kind: 'typing'; delay?: number };

export const liveDemo = {
  project: 'Naniksa', // TODO: the project to feature
  title: 'Naniksa, running.',
  caption: 'A replay of a gesture session. Each line is an action Naniksa sends to the OS.', // TODO: confirm
  window: 'naniksa — session',
  // TODO: replace with lines copied from a real Naniksa session log.
  script: [
    { kind: 'cmd', text: 'python naniksa.py --camera 0' },
    { kind: 'out', text: 'camera ready · tracking 1 hand', tone: 'muted', delay: 500 },
    { kind: 'typing', delay: 400 },
    { kind: 'out', text: 'open palm   → move cursor', tone: 'ok', delay: 700 },
    { kind: 'out', text: 'pinch       → left click', tone: 'ok', delay: 600 },
    { kind: 'out', text: 'swipe up    → scroll up', tone: 'ok', delay: 600 },
    { kind: 'out', text: 'two fingers → right click', tone: 'ok', delay: 600 }, // TODO: confirm gesture
    { kind: 'typing', delay: 300 },
    { kind: 'out', text: 'session closed · camera released', tone: 'accent', delay: 700 },
  ] satisfies DemoLine[] as DemoLine[],
  github: 'TODO: https://github.com/Nikesh08906/naniksa',
};

export interface MiniProject {
  title: string;
  line: string;
  tags: string[];
  /** optional muted loop in /public/projects, e.g. "/projects/foo.mp4", played on hover */
  video?: string;
  /** optional still in /public/projects, e.g. "/projects/foo.webp" */
  poster?: string;
  github: string;
  live: string;
}

export const moreProjects: MiniProject[] = [
  {
    title: 'The Gesture Lab',
    line: 'This portfolio: a 3D lab you can drive with your real hand, in the browser.',
    tags: ['React', 'Three.js', 'MediaPipe'],
    github: 'https://github.com/Nikesh08906/Nik-portfolio',
    live: 'TODO: live link',
  },
  {
    title: 'TODO: project name',
    line: 'TODO: one line on what it does.',
    tags: ['TODO'],
    github: 'TODO',
    live: 'TODO',
  },
  {
    title: 'TODO: project name',
    line: 'TODO: one line on what it does.',
    tags: ['TODO'],
    github: 'TODO',
    live: 'TODO',
  },
];

// ─── 05 JOURNEY ─────────────────────────────────────────────────────────────

export type MilestoneKind = 'Education' | 'Project' | 'Hackathon' | 'Next';

export interface Milestone {
  year: string;
  kind: MilestoneKind;
  title: string;
  place: string;
  line: string;
}

export const milestones: Milestone[] = [
  {
    year: 'TODO',
    kind: 'Education',
    title: 'TODO: where it started',
    place: 'TODO: school or college',
    line: 'TODO: e.g. first line of code.',
  },
  {
    year: 'TODO',
    kind: 'Project',
    title: 'Built Naniksa',
    place: 'Personal project',
    line: 'Laptop control by hand gestures through the webcam.',
  },
  { year: 'TODO', kind: 'Project', title: 'Built AHAL AI', place: 'TODO: where', line: 'TODO: one line.' },
  {
    year: '2026',
    kind: 'Hackathon',
    title: 'Innodata AI Hackathon',
    place: 'Visual Task Factory track',
    line: 'TODO: what you built or placed.',
  },
  {
    year: '2026',
    kind: 'Hackathon',
    title: 'HackerRank Orchestrate',
    place: 'HackerRank · Dec 2026',
    line: 'TODO: one line on what you built or learned.',
  },
  {
    year: 'Next',
    kind: 'Next',
    title: 'Your team →',
    place: 'TODO: Remote / City',
    line: 'Looking for a team building things people can feel.', // TODO: confirm
  },
];

// ─── 06 TOOLBOX ─────────────────────────────────────────────────────────────
// `usedIn` shows on hover. TODO: prune to what you use, and fill in where each is used.

export interface Tool {
  name: string;
  icon?: IconKey;
  usedIn?: string[];
}

export const toolbox: { group: string; tools: Tool[] }[] = [
  {
    group: 'Languages',
    tools: [
      { name: 'Python', icon: 'python', usedIn: ['Naniksa'] },
      { name: 'TypeScript', icon: 'typescript', usedIn: ['The Gesture Lab'] },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    group: 'Frontend',
    tools: [
      { name: 'React', icon: 'react', usedIn: ['The Gesture Lab'] },
      { name: 'Three.js', icon: 'threejs', usedIn: ['The Gesture Lab'] },
      { name: 'GSAP', icon: 'gsap', usedIn: ['The Gesture Lab'] },
      { name: 'Tailwind CSS', icon: 'tailwind', usedIn: ['The Gesture Lab'] },
    ],
  },
  {
    group: 'Backend',
    tools: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Flask', icon: 'flask' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    group: 'AI & ML',
    tools: [
      { name: 'MediaPipe', icon: 'mediapipe', usedIn: ['Naniksa', 'The Gesture Lab'] },
      { name: 'OpenCV', icon: 'opencv', usedIn: ['Naniksa'] },
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'scikit-learn', icon: 'scikitlearn' },
      { name: 'Hugging Face', icon: 'huggingface' },
    ],
  },
  {
    group: 'Tools',
    tools: [
      { name: 'Git', icon: 'git' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Vercel', icon: 'vercel', usedIn: ['The Gesture Lab'] },
      { name: 'Figma', icon: 'figma' },
      { name: 'Linux', icon: 'linux' },
    ],
  },
];

// ─── 07 CONTACT ─────────────────────────────────────────────────────────────

export const contact = {
  /** Rendered as "Let's build." with the last word in italic accent. */
  heading: ['Let’s', 'build.'],
  line: 'Hiring, collaborating, or curious about gesture interfaces? My inbox is open.', // TODO: confirm
  /** The pin-board on the right. */
  board: {
    badgeCta: 'Take my badge', // downloads a contact card (.vcf)
    folderLabel: 'Résumé',
    folderCta: 'Open file ↗',
    polaroidPhoto: 'TODO: /me.webp', // TODO: a photo at public/me.webp (4:5)
    polaroidCaption: 'late nights at the lab', // TODO: your own caption (shown handwritten)
    polaroidHref: 'TODO: link the photo opens',
    note: ['Open to', 'TODO: roles, e.g. AI / full stack roles', 'TODO: Remote / City'],
  },
};
