import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProjectsSection } from '@/components/sections/ProjectsSection'

describe('ProjectsSection', () => {
  it('filters projects by search query and category tabs', async () => {
    render(<ProjectsSection />)

    const searchInput = screen.getByLabelText(/search projects/i)
    fireEvent.change(searchInput, { target: { value: 'School Van' } })
    expect(screen.getByText('School Van Tracking System')).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.queryByText('Room Booking Application')).not.toBeInTheDocument()
    })

    fireEvent.change(searchInput, { target: { value: '' } })
    fireEvent.click(screen.getByRole('tab', { name: /saas & systems/i }))
    expect(screen.getByText('SaaS Management Dashboard')).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.queryByText('School Van Tracking System')).not.toBeInTheDocument()
    })
  })
})
