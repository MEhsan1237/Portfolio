import { describe, expect, it } from 'vitest'
import { getProjectBySlug, getRelatedProjects, projectsData } from '@/data/projects.data'

describe('projectsData integrity', () => {
  it('contains all 5 required case studies with unique slugs', () => {
    const slugs = projectsData.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs).toEqual(
      expect.arrayContaining([
        'school-van-tracking',
        'resume-maker',
        'room-booking',
        'ecommerce-platform',
        'saas-dashboard',
      ]),
    )
  })

  it('returns project by slug and excludes it from related projects', () => {
    const project = getProjectBySlug('school-van-tracking')
    expect(project).toBeDefined()
    const related = getRelatedProjects('school-van-tracking', 3)
    expect(related.length).toBe(3)
    expect(related.some((r) => r.slug === 'school-van-tracking')).toBe(false)
  })
})
