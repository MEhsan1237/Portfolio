'use client'

import { Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { Container } from '@/components/layout/Container'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { MotionReveal } from '@/components/shared/MotionWrapper'
import { Input } from '@/components/ui/Input'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { projectsData } from '@/data/projects.data'
import { cn } from '@/lib/cn'
import { MOTION_DURATIONS, MOTION_EASING } from '@/lib/motion'
import type { ProjectCategory } from '@/types/project.types'

const FILTERS: { value: ProjectCategory; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'mobile', label: 'Flutter & Mobile' },
  { value: 'fullstack', label: 'Full-Stack Web' },
  { value: 'saas', label: 'SaaS & Systems' },
]

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return projectsData.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory
      if (!matchesCategory) return false
      if (!query) return true
      const searchable = [
        project.title,
        project.tagline,
        project.summary,
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase()
      return searchable.includes(query)
    })
  }, [activeCategory, searchQuery])

  return (
    <section id="projects" className="py-16 sm:py-24 scroll-mt-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <MotionReveal>
            <SectionHeading
              eyebrow="Selected Work"
              title="Production case studies & engineering builds."
              description="Search or filter by stack, preview highlights inline, or open any dedicated project URL for architecture, database design, and challenges."
              className="mb-0"
            />
          </MotionReveal>

          <div className="flex flex-col gap-3 sm:items-end min-w-0">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or stack..."
                aria-label="Search projects"
                className="pl-10 pr-9"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear project search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => {
                const selected = activeCategory === filter.value
                return (
                  <button
                    key={filter.value}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(filter.value)}
                    className={cn(
                      'relative rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer',
                      selected
                        ? 'border-transparent text-white'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]',
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-[var(--accent-primary)] shadow-[var(--shadow-glow)]"
                      />
                    ) : null}
                    {filter.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASING.outExpo }}
            className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center"
          >
            <p className="font-display text-base font-semibold text-[var(--text-primary)]">
              No projects match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Try searching for Flutter, Next.js, Node.js, Firebase, or reset the filter.
            </p>
          </motion.div>
        ) : (
          <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.14 } }}
                  transition={{
                    duration: MOTION_DURATIONS.base,
                    delay: Math.min(index * 0.04, 0.16),
                    ease: MOTION_EASING.outExpo,
                  }}
                  className="min-w-0"
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>
    </section>
  )
}
