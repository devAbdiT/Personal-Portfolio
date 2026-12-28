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
        'Build a responsive e-commerce storefront capable of handling complex filtering, sorting, pagination, and persistent cart state without a dedicated backend.',
      frontend: 'React 18, TypeScript, Redux Toolkit, React Router, Tailwind CSS v3, Vite',
      backend: 'None (client-side SPA consuming FakeStoreAPI)',
      database: 'Browser storage for persistent cart state',
    },
  },
];
