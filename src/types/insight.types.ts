export interface InsightFrontmatter {
  title: string
  excerpt: string
  publishedAt: string
  category: string
  readTime: string
  tags: string[]
  featured?: boolean
}

export interface InsightPost {
  slug: string
  frontmatter: InsightFrontmatter
  content: string
}
