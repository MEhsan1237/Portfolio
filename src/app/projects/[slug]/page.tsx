import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectCaseStudy } from '@/components/projects/ProjectCaseStudy'
import { JsonLd } from '@/components/shared/JsonLd'
import { siteConfig } from '@/config/site.config'
import {
  getAdjacentProjects,
  getProjectBySlug,
  getRelatedProjects,
  projectsData,
} from '@/data/projects.data'
import { buildProjectBreadcrumbJsonLd, buildProjectJsonLd } from '@/lib/seo'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return { title: 'Project Not Found' }
  }

  return {
    title: `${project.title} — Case Study`,
    description: `${project.tagline} ${project.summary}`,
    keywords: [project.title, ...project.technologies, siteConfig.name],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `${siteConfig.url}/projects/${project.slug}`,
      title: `${project.title} — ${siteConfig.name}`,
      description: project.summary,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — ${siteConfig.name}`,
      description: project.tagline,
    },
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const related = getRelatedProjects(project.slug, 3)
  const adjacent = getAdjacentProjects(project.slug)

  return (
    <>
      <JsonLd data={buildProjectJsonLd(project)} />
      <JsonLd data={buildProjectBreadcrumbJsonLd(project)} />
      <ProjectCaseStudy project={project} relatedProjects={related} adjacent={adjacent} />
    </>
  )
}
