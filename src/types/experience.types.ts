export interface ExperienceItem {
  id: string
  role: string
  company: string
  location: string
  type: 'Full-time' | 'Contract' | 'Freelance' | 'Product Engineering'
  period: string
  current?: boolean
  verifiedFromCv?: boolean
  summary: string
  highlights: string[]
  technologies: string[]
}

export type ServiceIconName =
  | 'smartphone'
  | 'tablet'
  | 'layers'
  | 'code'
  | 'server'
  | 'cloud'
  | 'database'
  | 'wrench'

export interface ServiceItem {
  id: string
  title: string
  description: string
  technologies: string[]
  iconName: ServiceIconName
  valueProposition: string
}

export interface EducationItem {
  id: string
  title: string
  institution: string
  period: string
  credentialType: 'Degree' | 'Certification' | 'Credential'
  verifiedFromCv?: boolean
  summary: string
  highlights: string[]
}
