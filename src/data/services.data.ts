import type { ServiceItem } from '@/types/experience.types'

export const servicesData: ServiceItem[] = [
  {
    id: 'flutter-mobile-app',
    title: 'Flutter Mobile App Development',
    description:
      'Production cross-platform mobile applications engineered in Dart with Clean Architecture, MVVM state isolation, offline persistence, and smooth animations.',
    technologies: ['Flutter', 'Dart', 'MVVM', 'Clean Architecture'],
    iconName: 'smartphone',
    valueProposition: 'Single maintainable codebase with native-grade responsiveness',
  },
  {
    id: 'android-ios-apps',
    title: 'Android & iOS Application Development',
    description:
      'Platform-aware mobile builds tailored for Android and iOS guidelines, background location workflows, push notifications, and release-ready packaging.',
    technologies: ['Flutter', 'React Native', 'FCM', 'Maps & Geolocation'],
    iconName: 'tablet',
    valueProposition: 'Consistent UX and reliable behavior across mobile devices',
  },
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Development',
    description:
      'End-to-end web platforms combining server-rendered Next.js interfaces, type-safe APIs, authentication, and scalable data persistence.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Node.js'],
    iconName: 'layers',
    valueProposition: 'SEO-ready frontend coupled cleanly with secure server logic',
  },
  {
    id: 'reactjs-development',
    title: 'React.js Development',
    description:
      'Modular, accessible component architectures, responsive dashboards, search/filter experiences, and zero-overflow layouts built with modern React.',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
    iconName: 'code',
    valueProposition: 'Reusable UI systems tested from 320px phones to wide monitors',
  },
  {
    id: 'backend-rest-apis',
    title: 'Backend & REST API Development',
    description:
      'Structured Node.js and Express.js services featuring layered controllers/services, Zod input validation, rate limiting, and consistent error contracts.',
    technologies: ['Node.js', 'Express.js', 'REST APIs', 'Zod'],
    iconName: 'server',
    valueProposition: 'Predictable, hardened API endpoints ready for production traffic',
  },
  {
    id: 'firebase-supabase',
    title: 'Firebase & Supabase Integration',
    description:
      'Real-time data streams, authentication flows, cloud storage, push notifications, and PostgreSQL Row-Level Security (RLS) policies.',
    technologies: ['Firebase', 'Firestore', 'Supabase', 'PostgreSQL RLS'],
    iconName: 'cloud',
    valueProposition: 'Real-time sync and tenant-safe cloud authorization',
  },
  {
    id: 'database-design',
    title: 'Database Design & Integration',
    description:
      'Normalized relational schemas and indexed NoSQL collections built to prevent race conditions, double bookings, and costly full-collection scans.',
    technologies: ['MongoDB', 'PostgreSQL', 'Cloud Firestore', 'Mongoose'],
    iconName: 'database',
    valueProposition: 'Data integrity and fast query paths under growing load',
  },
  {
    id: 'maintenance-optimization',
    title: 'Application Maintenance & Optimization',
    description:
      'Refactoring tightly coupled codebases, eliminating mobile layout overflow, optimizing Core Web Vitals, and adding Vitest & Playwright regression checks.',
    technologies: ['Clean Architecture', 'Vitest', 'Playwright', 'CI/CD'],
    iconName: 'wrench',
    valueProposition: 'Lower technical debt and confident, repeatable releases',
  },
]
