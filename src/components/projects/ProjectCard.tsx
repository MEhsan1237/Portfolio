import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { ProjectPreviewModal } from '@/components/projects/ProjectPreviewModal'
import { GitHubIcon } from '@/components/shared/BrandIcons'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import type { Project } from '@/types/project.types'

const CATEGORY_LABELS: Record<Project['category'], string> = {
  mobile: 'Mobile App',
  fullstack: 'Full-Stack Web',
  saas: 'SaaS Platform',
}

export function ProjectCard({ project }: { project: Project }) {
  const preview = project.screenshots[0]

  return (
    <Card hoverable className="group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
        {preview ? (
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
        <div className="absolute left-3 right-3 top-3 flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="accent" className="backdrop-blur-md">
              {CATEGORY_LABELS[project.category]}
            </Badge>
            <Badge variant="outline" className="bg-[var(--bg-surface)]/85 backdrop-blur-md">
              {project.year}
            </Badge>
          </div>
          {project.featured ? (
            <Badge variant="success" className="bg-[var(--bg-surface)]/90 backdrop-blur-md">
              <Sparkles className="h-3 w-3" />
              <span>Featured</span>
            </Badge>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <span className="shrink-0 text-xs font-mono text-[var(--text-muted)]">
            {project.status}
          </span>
        </div>

        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
          {project.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <Badge key={tech} variant="default">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 mt-5">
          <div className="flex items-center gap-1.5">
            <Button asChild variant="primary" size="sm" className="group/btn">
              <Link href={`/projects/${project.slug}`}>
                <span>View Details</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>
            </Button>
            <ProjectPreviewModal project={project} />
          </div>

          <div className="flex items-center gap-1.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  )
}
