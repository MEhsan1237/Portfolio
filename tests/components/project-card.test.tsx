import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { projectsData } from '@/data/projects.data'

describe('ProjectCard', () => {
  it('renders project title and View Details link to dedicated case study route', () => {
    const project = projectsData[0]
    render(<ProjectCard project={project} />)

    expect(screen.getByText(project.title)).toBeInTheDocument()
    const detailsLink = screen.getByRole('link', { name: /view details/i })
    expect(detailsLink).toHaveAttribute('href', `/projects/${project.slug}`)
  })
})
