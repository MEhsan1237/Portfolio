import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Gauge,
  GitBranch,
  Layers,
  Lock,
  Server,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import { ArchitectureDiagram } from '@/components/projects/ArchitectureDiagram'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ScreenshotGallery } from '@/components/projects/ScreenshotGallery'
import { GitHubIcon } from '@/components/shared/BrandIcons'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import {
  MotionBadgeItem,
  MotionPageEntrance,
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from '@/components/shared/MotionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import type { Project } from '@/types/project.types'

const METHOD_BADGE_COLORS: Record<string, string> = {
  GET: 'text-emerald-600 dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  POST: 'text-violet-600 dark:text-violet-300 border-violet-500/30 bg-violet-500/10',
  PATCH: 'text-amber-600 dark:text-amber-300 border-amber-500/30 bg-amber-500/10',
  PUT: 'text-blue-600 dark:text-blue-300 border-blue-500/30 bg-blue-500/10',
  DELETE: 'text-red-600 dark:text-red-400 border-red-500/30 bg-red-500/10',
}

export function ProjectCaseStudy({
  project,
  relatedProjects,
  adjacent,
}: {
  project: Project
  relatedProjects: Project[]
  adjacent: { previous: Project | null; next: Project | null }
}) {
  return (
    <MotionPageEntrance>
      <article className="py-10 sm:py-16">
        <Container>
        <Breadcrumbs
          items={[
            { label: 'Portfolio', href: '/' },
            { label: 'Projects', href: '/#projects' },
            { label: project.title },
          ]}
        />

        {/* 1. Project Hero & Overview */}
        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.status}</Badge>
            <Badge variant="outline">{project.year}</Badge>
            <Badge variant="default">{project.architecture.pattern}</Badge>
          </div>

          <h1 className="mt-4 font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
            {project.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base font-medium text-[var(--accent-primary)]">
            {project.tagline}
          </p>
          <p className="mt-3 max-w-3xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild size="md">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub Repository</span>
              </a>
            </Button>

            {project.liveUrl ? (
              <Button asChild variant="secondary" size="md">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              </Button>
            ) : null}

            <Button asChild variant="ghost" size="md">
              <Link href="/#projects">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Portfolio</span>
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  {metric.label}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* 2. Screenshots & Lightbox */}
        {project.screenshots.length > 0 ? (
          <section aria-labelledby="screenshots-heading" className="mt-10">
            <h2 id="screenshots-heading" className="sr-only">
              Application Screenshots
            </h2>
            <ScreenshotGallery screenshots={project.screenshots} />
          </section>
        ) : null}

        {/* 3. Role & Technologies */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                My Role & Responsibilities
              </h2>
            </CardHeader>
            <CardContent>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.role}
              </p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Technologies & Tools
              </h2>
            </CardHeader>
            <CardContent>
              <MotionStaggerGroup immediate stagger={0.035} className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <MotionBadgeItem key={tech}>
                    <Badge variant="accent">{tech}</Badge>
                  </MotionBadgeItem>
                ))}
              </MotionStaggerGroup>
            </CardContent>
          </Card>
        </div>

        {/* 4. Problem & Solution */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Problem Statement
              </h2>
            </CardHeader>
            <CardContent>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Engineered Solution
              </h2>
            </CardHeader>
            <CardContent>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.solution}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* 5. System Architecture Overview, Diagram & Technical Breakdown */}
        <section aria-labelledby="architecture-heading" className="mt-8">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-[var(--accent-primary)]" />
                <h2
                  id="architecture-heading"
                  className="font-display text-xl font-bold text-[var(--text-primary)]"
                >
                  Architecture Overview — {project.architecture.pattern}
                </h2>
              </div>
              <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.architecture.summary}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <ArchitectureDiagram layers={project.architecture.layers} />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { label: 'Frontend / Client', value: project.architecture.frontend },
                  { label: 'Backend & Services', value: project.architecture.backend },
                  { label: 'Authentication Flow', value: project.architecture.authFlow },
                  { label: 'State Management', value: project.architecture.stateManagement },
                  { label: 'Error Handling', value: project.architecture.errorHandling },
                  { label: 'Deployment Architecture', value: project.architecture.deployment },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-4"
                  >
                    <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {item.label}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 6. Key Features & Implementation Details */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Key Features
              </h2>
            </CardHeader>
            <CardContent>
              <MotionStaggerGroup stagger={0.04}>
                <ul className="space-y-2.5">
                  {project.features.map((feature) => (
                    <MotionStaggerItem key={feature}>
                      <li className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                        <span>{feature}</span>
                      </li>
                    </MotionStaggerItem>
                  ))}
                </ul>
              </MotionStaggerGroup>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-[var(--accent-primary)]" />
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Implementation Details
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5">
                {project.implementationDetails.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* 7. Database Architecture (when applicable) */}
        {project.databaseDesign ? (
          <section aria-labelledby="database-heading" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <Database className="h-5 w-5 text-[var(--accent-primary)]" />
                  <h2
                    id="database-heading"
                    className="font-display text-xl font-bold text-[var(--text-primary)]"
                  >
                    Database Architecture — {project.databaseDesign.engine}
                  </h2>
                </div>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {project.databaseDesign.overview}
                </p>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {project.databaseDesign.tables.map((table) => (
                  <div
                    key={table.name}
                    className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-4"
                  >
                    <h3 className="font-mono text-sm font-bold text-[var(--accent-primary)]">
                      {table.name}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{table.purpose}</p>
                    <div className="mt-3 w-full max-w-full overflow-x-auto">
                      <table className="w-full min-w-[360px] text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                            <th className="py-2 pr-3 font-semibold">Column</th>
                            <th className="py-2 pr-3 font-semibold">Type</th>
                            <th className="py-2 font-semibold">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-subtle)]">
                          {table.columns.map((col) => (
                            <tr key={col.name}>
                              <td className="py-2 pr-3 font-mono font-medium text-[var(--text-primary)]">
                                {col.name}
                              </td>
                              <td className="py-2 pr-3 font-mono text-[var(--accent-primary)]">
                                {col.type}
                              </td>
                              <td className="py-2 text-[var(--text-secondary)]">{col.notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        ) : null}

        {/* 8. API Architecture (when applicable) */}
        {project.apiArchitecture ? (
          <section aria-labelledby="api-heading" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <Server className="h-5 w-5 text-[var(--accent-primary)]" />
                  <h2
                    id="api-heading"
                    className="font-display text-xl font-bold text-[var(--text-primary)]"
                  >
                    API Architecture & Communication
                  </h2>
                </div>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {project.apiArchitecture.overview}
                </p>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {project.apiArchitecture.endpoints.map((ep) => (
                  <div
                    key={`${ep.method}-${ep.path}`}
                    className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3.5 min-w-0"
                  >
                    <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${METHOD_BADGE_COLORS[ep.method] ?? ''}`}
                      >
                        {ep.method}
                      </span>
                      <code className="font-mono text-xs sm:text-sm text-[var(--text-primary)] break-all">
                        {ep.path}
                      </code>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{ep.purpose}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        ) : null}

        {/* 9. Security & Performance Considerations */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-[var(--accent-primary)]" />
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Security Considerations
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5">
                {project.securityConsiderations.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Gauge className="h-5 w-5 text-[var(--accent-primary)]" />
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Performance Considerations
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5">
                {project.performanceConsiderations.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* 10. Technical Challenges, Engineering Decisions & Outcomes */}
        <section aria-labelledby="challenges-heading" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-[var(--accent-primary)]" />
                <h2
                  id="challenges-heading"
                  className="font-display text-xl font-bold text-[var(--text-primary)]"
                >
                  Technical Challenges & Resolutions
                </h2>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.challenges.map((challenge) => (
                <div
                  key={challenge.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-4 sm:p-5"
                >
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {challenge.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Challenge:</strong>{' '}
                    {challenge.problem}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    <strong className="text-[var(--accent-primary)]">Resolution:</strong>{' '}
                    {challenge.resolution}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <GitBranch className="h-5 w-5 text-[var(--accent-primary)]" />
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Engineering Decisions
                </h2>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {project.engineeringDecisions.map((item) => (
                <div
                  key={item.decision}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-4"
                >
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.decision}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                    {item.rationale}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[var(--accent-primary)]" />
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Actual Outcomes
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project sequence navigation"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {adjacent.previous ? (
            <Link
              href={`/projects/${adjacent.previous.slug}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 hover:border-[var(--accent-border)] transition-colors min-w-0"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform group-hover:-translate-x-1" />
                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-muted)]">Previous Project</p>
                  <p className="truncate font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                    {adjacent.previous.title}
                  </p>
                </div>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {adjacent.next ? (
            <Link
              href={`/projects/${adjacent.next.slug}`}
              className="group flex items-center justify-end gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 text-right hover:border-[var(--accent-border)] transition-colors min-w-0"
            >
              <div className="min-w-0">
                <p className="text-xs text-[var(--text-muted)]">Next Project</p>
                <p className="truncate font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {adjacent.next.title}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform group-hover:translate-x-1" />
            </Link>
          ) : null}
        </nav>

        {/* Related Projects */}
        {relatedProjects.length > 0 ? (
          <MotionReveal>
            <section
              aria-labelledby="related-heading"
              className="mt-14 border-t border-[var(--border-subtle)] pt-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <h2
                  id="related-heading"
                  className="font-display text-2xl font-bold text-[var(--text-primary)]"
                >
                  Related Engineering Projects
                </h2>
                <Button asChild variant="secondary" size="sm">
                  <Link href="/#projects">
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to Portfolio</span>
                  </Link>
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((related) => (
                  <ProjectCard key={related.slug} project={related} />
                ))}
              </div>
            </section>
          </MotionReveal>
        ) : null}
      </Container>
    </article>
    </MotionPageEntrance>
  )
}
