import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site.config'
import { projectsData } from '@/data/projects.data'
import { getAllInsights } from '@/services/mdx.service'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const insights = await getAllInsights()

  const projectUrls: MetadataRoute.Sitemap = projectsData.map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  const insightUrls: MetadataRoute.Sitemap = insights.map((post) => ({
    url: `${siteConfig.url}/insights/${post.slug}`,
    lastModified: new Date(post.frontmatter.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.75,
  }))

  return [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/resume`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...projectUrls,
    ...insightUrls,
  ]
}
