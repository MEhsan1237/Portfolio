'use client'

import { ArrowUpRight, CheckCircle2, Eye, Layers } from 'lucide-react'
import Link from 'next/link'
import { GitHubIcon } from '@/components/shared/BrandIcons'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/Modal'
import type { Project } from '@/types/project.types'

export function ProjectPreviewModal({ project }: { project: Project }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" aria-label={`Quick preview ${project.title}`}>
          <Eye className="h-4 w-4" />
          <span className="sr-only sm:not-sr-only">Preview</span>
        </Button>
      </DialogTrigger>
      <DialogContent title={project.title} description={project.tagline}>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="accent">{project.architecture.pattern}</Badge>
            <Badge variant="outline">{project.status}</Badge>
            <Badge variant="default">{project.year}</Badge>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.summary}
          </p>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              <Layers className="h-4 w-4" />
              <span>Architecture Summary</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
              {project.architecture.summary}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Key Capabilities
            </p>
            <ul className="mt-2 space-y-1.5">
              {project.features.slice(0, 4).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
            <Button asChild size="sm">
              <Link href={`/projects/${project.slug}`}>
                <span>Open Full Case Study</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
