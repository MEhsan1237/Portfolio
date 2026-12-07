export type SkillFocusTag = 'Core' | 'Production' | 'Architecture' | 'Tooling'

export interface SkillItem {
  name: string
  focus: SkillFocusTag
}

export type SkillGroupIconName =
  | 'terminal'
  | 'smartphone'
  | 'layout'
  | 'server'
  | 'database'
  | 'cloud'
  | 'plug'
  | 'blocks'
  | 'wrench'

export interface SkillGroup {
  id: string
  title: string
  subtitle: string
  iconName: SkillGroupIconName
  skills: SkillItem[]
}
