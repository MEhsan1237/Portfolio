import type { SkillGroup } from '@/types/skill.types'

export const skillGroupsData: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Typed and dynamic languages for mobile, web, and backend systems',
    iconName: 'terminal',
    skills: [
      { name: 'Dart', focus: 'Core' },
      { name: 'TypeScript', focus: 'Core' },
      { name: 'JavaScript (ES2023+)', focus: 'Core' },
      { name: 'SQL', focus: 'Production' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    subtitle: 'Cross-platform Android and iOS engineering',
    iconName: 'smartphone',
    skills: [
      { name: 'Flutter', focus: 'Core' },
      { name: 'React Native', focus: 'Production' },
      { name: 'Android & iOS App Builds', focus: 'Production' },
      { name: 'State Management (Provider / MVVM)', focus: 'Core' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive, accessible, and SEO-friendly web interfaces',
    iconName: 'layout',
    skills: [
      { name: 'React.js', focus: 'Core' },
      { name: 'Next.js (App Router)', focus: 'Core' },
      { name: 'Tailwind CSS', focus: 'Core' },
      { name: 'Motion & Micro-Interactions', focus: 'Production' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Modular server services, validation, and secure email workflows',
    iconName: 'server',
    skills: [
      { name: 'Node.js', focus: 'Core' },
      { name: 'Express.js', focus: 'Core' },
      { name: 'Next.js Route Handlers', focus: 'Production' },
      { name: 'Zod Schema Validation', focus: 'Core' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational and NoSQL modeling with indexing & integrity',
    iconName: 'database',
    skills: [
      { name: 'MongoDB & Mongoose', focus: 'Core' },
      { name: 'PostgreSQL', focus: 'Production' },
      { name: 'Cloud Firestore', focus: 'Core' },
    ],
  },
  {
    id: 'cloud-services',
    title: 'Cloud & Backend Services',
    subtitle: 'Managed auth, real-time sync, hosting, and security rules',
    iconName: 'cloud',
    skills: [
      { name: 'Firebase (Auth, Firestore, FCM)', focus: 'Core' },
      { name: 'Supabase (Auth, Postgres, RLS)', focus: 'Production' },
      { name: 'Vercel Deployment', focus: 'Production' },
    ],
  },
  {
    id: 'apis-integrations',
    title: 'APIs & Integrations',
    subtitle: 'Third-party services, real-time feeds, and transactional pipelines',
    iconName: 'plug',
    skills: [
      { name: 'RESTful APIs', focus: 'Core' },
      { name: 'GitHub REST API', focus: 'Production' },
      { name: 'Resend / SMTP Email', focus: 'Production' },
      { name: 'Maps & Geolocation APIs', focus: 'Production' },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture & Engineering',
    subtitle: 'Maintainable structure, separation of concerns, and testability',
    iconName: 'blocks',
    skills: [
      { name: 'Clean Architecture', focus: 'Architecture' },
      { name: 'MVVM Pattern', focus: 'Architecture' },
      { name: 'Separation of Concerns', focus: 'Architecture' },
      { name: 'Responsive & Accessible UI', focus: 'Core' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Version control, CI automation, and quality verification',
    iconName: 'wrench',
    skills: [
      { name: 'Git & GitHub', focus: 'Tooling' },
      { name: 'GitHub Actions CI', focus: 'Tooling' },
      { name: 'Vitest & Testing Library', focus: 'Tooling' },
      { name: 'Playwright E2E', focus: 'Tooling' },
    ],
  },
]
