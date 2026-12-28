export interface ProjectDetails {
  problem?: string;
  role?: string;
  frontend: string;
  backend: string;
  database: string;
  challenge?: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Full-Stack' | 'Frontend';
  description: string;
  tags: string[];
  repo: string;
  demo: string;
  image: string;
  details: ProjectDetails;
}

// Full-stack projects are listed first, followed by frontend projects.
export const projects: ProjectItem[] = [
  {
    id: 1,
    slug: 'typerace',
    title: 'TypeRace (Multiplayer Typing Platform)',
    shortTitle: 'TypeRace',
    category: 'Full-Stack',
    description:
      'Real-time multiplayer typing battle platform with server-verified anti-cheat, Elo skill ratings, ghost replays, and installable PWA offline practice.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Pusher', 'Redis', 'Tailwind'],
    repo: 'https://github.com/devAbdiT/TypeRace',
    demo: 'https://type-race-kappa.vercel.app/',
    image: 'bg-gradient-to-br from-slate-900 via-slate-800 to-primary-950',
    details: {
      problem:
        'Practising typing alone can quickly get boring, while racing other people gives a reason to keep improving. But a competition only matters if players trust the results. TypeRace offers live multiplayer races and checks scores on the server to block unrealistic ones.',
      role: 'Sole developer. I built the project on my own.',
      frontend: 'Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion, Recharts, Serwist (PWA)',
      backend: 'Next.js API Routes, Pusher Channels (real-time), Upstash Redis (rate limiting), NextAuth v4, Zod',
      database: 'PostgreSQL (Neon) with Prisma ORM',
      challenge:
        'Concurrent race finish requests could double-award Elo ratings or broadcast duplicate race-finished events, and in-memory rate limiters reset across serverless invocations. Solved with an atomic prisma.room.updateMany guard inside finalizeRace() (proceeding only when count === 1) wrapped in prisma.$transaction, plus Upstash Redis sliding-window rate limiting that fails open if Redis is unreachable.',
    },
  },
  {
    id: 2,
    slug: 'medicare',
    title: 'MediCare (Hospital Management System)',
    shortTitle: 'MediCare',
    category: 'Full-Stack',
    description:
      'Full-stack hospital management system with real-time doctor availability, queue management with token numbers, and role-based access control.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind'],
    repo: 'https://github.com/devAbdiT/MediCare',
    demo: 'https://medi-care-tan-seven.vercel.app/',
    image: 'bg-gradient-to-b from-slate-800 via-slate-900 to-primary-950',
    details: {
      problem:
        'Managing a hospital means keeping track of appointments, patient queues, doctor availability and staff at the same time. Patients, doctors, receptionists and admins each need different information. MediCare brings this into one system, where each role sees only what it is allowed to.',
      role: 'Sole developer. I built the project on my own.',
      frontend: 'Next.js 16, React 19, TypeScript, Tailwind CSS v4, Redux Toolkit, Radix/shadcn, Recharts',
      backend: 'Next.js App Router APIs, Better Auth, Zod, Nodemailer',
      database: 'PostgreSQL with Prisma ORM',
    },
  },
  {
    id: 3,
    slug: 'habit-tracker',
    title: 'Habit Tracker (Serene)',
    shortTitle: 'Habit Tracker',
    category: 'Full-Stack',
    description:
      'Full-stack habit tracking app with a Day/Week/Month/Year matrix dashboard, recurrence engine, streak tracking, analytics charts, and optional email reminders.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind'],
    repo: 'https://github.com/devAbdiT/Habit-Tracker',
    demo: 'https://habittracker-six-wine.vercel.app/',
    image: 'bg-gradient-to-br from-slate-900 via-slate-800 to-secondary-950',
    details: {
      problem:
        "Setting a goal is easy, but staying consistent with it is much harder. People need to plan what to do and check whether they're actually doing it. Habit Tracker lets users schedule goals by day, week, month or year and review their progress for each period.",
      role: 'Sole developer. I built the project on my own.',
      frontend: 'Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Recharts, Sonner',
      backend: 'Next.js API Routes, NextAuth v5 (Credentials + JWT, bcrypt), Resend cron reminders, Vitest',
      database: 'PostgreSQL with Prisma ORM',
    },
  },
  {
    id: 4,
    slug: 'devoverflow',
    title: 'DevOverflow (StackOverflow Clone)',
    shortTitle: 'DevOverflow',
    category: 'Full-Stack',
    description:
      'A full-stack Q&A platform for developers to ask questions, share answers, and engage in technical discussions with upvoting and bookmarking.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'NextAuth', 'Tailwind'],
    repo: 'https://github.com/devAbdiT/DevFlow',
    demo: '',
    image: 'bg-gradient-to-tl from-slate-900 via-slate-800 to-primary-900',
    details: {
      problem:
        'Developers often get stuck on problems that someone else has already solved. They need one place to ask questions, share answers and find the most helpful ones. DevOverflow supports this with voting, search, filtering and bookmarks.',
      role: 'Sole developer. I built the project on my own.',
      frontend: 'Next.js 16, React 19, TypeScript, Tailwind CSS v4, MDXEditor, shadcn',
      backend: 'Next.js App Router APIs, NextAuth v5, Zod, AI SDK',
      database: 'MongoDB with Mongoose',
    },
  },
  {
    id: 5,
    slug: 'lumina-shop',
    title: 'Lumina Shop (E-commerce)',
    shortTitle: 'Lumina Shop',
    category: 'Frontend',
    description:
      'A modern e-commerce platform featuring product browsing, filtering, real-time search, dual-mode pagination (standard & infinite scroll), and a persistent shopping cart.',
    tags: ['React', 'TypeScript', 'Redux', 'Tailwind'],
    repo: 'https://github.com/devAbdiT/Lumina-Shop',
    demo: 'https://lumina-shop-wine.vercel.app/',
    image: 'bg-gradient-to-tr from-secondary-900 via-slate-800 to-slate-900',
    details: {
      problem:
        'Online shoppers want to find products and decide what to buy without losing track of their choices. A confusing cart or wishlist makes that harder. Lumina Shop combines product browsing, a shopping cart and a wishlist in one simple store.',
      role: 'Sole developer. I built the project on my own.',
      frontend: 'React 18, TypeScript, Redux Toolkit, React Router, Tailwind CSS v3, Vite',
      backend: 'None (client-side SPA consuming FakeStoreAPI)',
      database: 'Browser storage for persistent cart state',
    },
  },
];

// Maps skill labels from Skills.tsx to normalized terms matched against each project's
// verified tags and architecture breakdown.
const skillAliases: Record<string, string[]> = {
  'react': ['react'],
  'next.js': ['next.js'],
  'redux toolkit': ['redux'],
  'tailwind css': ['tailwind'],
  'shadcn/ui': ['shadcn'],
  'prisma orm': ['prisma'],
  'postgresql': ['postgresql'],
  'mongodb': ['mongodb'],
  'typescript': ['typescript'],
  'auth & rbac': ['nextauth', 'better auth', 'role-based'],
  'rest apis': ['api routes', 'app router apis', 'fakestoreapi'],
};

export function projectMatchesSkill(project: ProjectItem, skillName: string): boolean {
  const key = skillName.toLowerCase();
  const terms = skillAliases[key];
  if (!terms) return false;

  const haystack = [
    project.description,
    ...project.tags,
    project.details.frontend,
    project.details.backend,
    project.details.database,
  ]
    .join(' ')
    .toLowerCase();

  return terms.some((term) => haystack.includes(term));
}
