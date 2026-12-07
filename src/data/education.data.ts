import type { EducationItem } from '@/types/experience.types'

/**
 * Verified degree, institution, study duration, and certifications should be populated
 * directly from Muhammad Ehsan's CV PDF without inventing unverified credentials.
 */
export const educationData: EducationItem[] = [
  {
    id: 'edu-degree-pending-cv',
    title: 'Degree & Academic Qualification (Add exact degree from CV)',
    institution: 'Institution Name (Verify from CV)',
    period: 'Study Duration (Verify from CV)',
    credentialType: 'Degree',
    verifiedFromCv: false,
    summary:
      'Placeholder entry awaiting your exact degree title, university/institution name, and study duration from your CV PDF so zero unverified claims are published.',
    highlights: [
      'Core foundations in Software Engineering, Data Structures, Databases, and System Design',
    ],
  },
  {
    id: 'cert-pending-cv',
    title: 'Professional Certifications & Credentials (Add from CV)',
    institution: 'Issuing Organization (Verify from CV)',
    period: 'Credential Date (Verify from CV)',
    credentialType: 'Certification',
    verifiedFromCv: false,
    summary:
      'Ready to list your verified Flutter, Dart, React, Node.js, or cloud certifications with exact issuing organizations and credential IDs from your CV.',
    highlights: [
      'Clean Architecture, MVVM, Full-Stack Web & Cloud Integrations',
    ],
  },
]
