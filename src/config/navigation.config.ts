export type SectionId =
  | 'home'
  | 'about'
  | 'services'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'insights'
  | 'contact'

export interface NavItem {
  id: SectionId
  label: string
  href: `/#${SectionId}`
}

export const primaryNavItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/#home' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'services', label: 'Services', href: '/#services' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
]

export const allSectionIds: SectionId[] = [
  'home',
  'about',
  'services',
  'skills',
  'experience',
  'projects',
  'education',
  'insights',
  'contact',
]
