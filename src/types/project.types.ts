export type ProjectCategory = 'all' | 'mobile' | 'fullstack' | 'saas'

export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
  aspect?: 'desktop' | 'mobile'
}

export interface DatabaseTable {
  name: string
  purpose: string
  columns: {
    name: string
    type: string
    notes: string
  }[]
}

export interface ApiEndpointSpec {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path: string
  purpose: string
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  slug: string
  title: string
  tagline: string
  category: Exclude<ProjectCategory, 'all'>
  featured: boolean
  year: string
  status: 'Production' | 'Live Beta' | 'Case Study'
  role: string
  summary: string
  problem: string
  solution: string
  architecture: {
    pattern: string
    summary: string
    layers: {
      name: string
      responsibility: string
      stack: string[]
    }[]
    frontend: string
    backend: string
    authFlow: string
    stateManagement: string
    errorHandling: string
    deployment: string
  }
  features: string[]
  technologies: string[]
  databaseDesign?: {
    engine: string
    overview: string
    tables: DatabaseTable[]
  }
  apiArchitecture?: {
    overview: string
    endpoints: ApiEndpointSpec[]
  }
  securityConsiderations: string[]
  performanceConsiderations: string[]
  challenges: {
    title: string
    problem: string
    resolution: string
  }[]
  engineeringDecisions: {
    decision: string
    rationale: string
  }[]
  implementationDetails: string[]
  outcomes: string[]
  metrics: ProjectMetric[]
  screenshots: ProjectScreenshot[]
  githubUrl: string
  liveUrl?: string
  accentFrom: string
  accentTo: string
}
