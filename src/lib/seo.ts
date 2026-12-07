import { siteConfig } from '@/config/site.config'
import type { InsightPost } from '@/types/insight.types'
import type { Project } from '@/types/project.types'

export function buildPersonEntity() {
  return {
    '@type': 'Person',
    '@id': `${siteConfig.url}/#person`,
    name: siteConfig.name,
    description: siteConfig.description,
    jobTitle: siteConfig.role,
    url: siteConfig.url,
    image: `${siteConfig.url}/opengraph-image`,
    email: `mailto:${siteConfig.email}`,
    sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin, siteConfig.socials.x],
    knowsAbout: [
      'Flutter',
      'Dart',
      'React',
      'Next.js',
      'React Native',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Firebase',
      'Supabase',
      'REST APIs',
      'Clean Architecture',
      'MVVM',
    ],
  }
}

export function buildProfilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${siteConfig.url}/#profilepage`,
    url: siteConfig.url,
    name: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    mainEntity: buildPersonEntity(),
  }
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: `${siteConfig.name} Portfolio`,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      '@id': `${siteConfig.url}/#person`,
    },
  }
}

export function buildProjectJsonLd(project: Project) {
  const projectUrl = `${siteConfig.url}/projects/${project.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': project.category === 'mobile' ? 'SoftwareApplication' : 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: projectUrl,
    image: `${projectUrl}/opengraph-image`,
    applicationCategory: project.category === 'mobile' ? 'MobileApplication' : 'WebApplication',
    operatingSystem: project.category === 'mobile' ? 'Android, iOS' : 'Web',
    author: {
      '@type': 'Person',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    keywords: project.technologies.join(', '),
  }
}

export function buildProjectBreadcrumbJsonLd(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Portfolio',
        item: siteConfig.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projects',
        item: `${siteConfig.url}/#projects`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${siteConfig.url}/projects/${project.slug}`,
      },
    ],
  }
}

export function buildInsightArticleJsonLd(post: InsightPost) {
  const articleUrl = `${siteConfig.url}/insights/${post.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    datePublished: post.frontmatter.publishedAt,
    url: articleUrl,
    image: `${articleUrl}/opengraph-image`,
    author: {
      '@type': 'Person',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    keywords: post.frontmatter.tags.join(', '),
  }
}
