import type { ExperienceItem } from '@/types/experience.types'

/**
 * Verified CV entries should replace or extend this list once the CV PDF is reviewed.
 * No synthetic company names, employment dates, or unverified metrics are fabricated here.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-software-engineering',
    role: 'Software Engineer — Flutter & Full-Stack Development',
    company: 'Independent & Product Engineering Portfolio',
    location: 'Remote',
    type: 'Product Engineering',
    period: 'Current Focus (Verify exact dates from CV)',
    current: true,
    verifiedFromCv: false,
    summary:
      'Building cross-platform mobile applications and full-stack web systems spanning real-time tracking, booking workflows, e-commerce, and multi-tenant SaaS interfaces.',
    highlights: [
      'Structured Flutter applications using Clean Architecture and MVVM for testable separation between UI, domain use cases, and Firebase/REST repositories.',
      'Developed full-stack React, Next.js, Node.js, Express.js, MongoDB, and Supabase platforms with Zod validation and responsive layouts.',
      'Verify and update exact employer names, titles, and employment dates directly from your CV PDF.',
    ],
    technologies: ['Flutter', 'Dart', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Firebase', 'Supabase'],
  },
]
