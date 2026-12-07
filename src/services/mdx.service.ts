import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import type { InsightFrontmatter, InsightPost } from '@/types/insight.types'

const INSIGHTS_DIR = path.join(process.cwd(), 'src', 'content', 'insights')

export async function getAllInsights(): Promise<InsightPost[]> {
  try {
    const entries = await fs.readdir(INSIGHTS_DIR)
    const mdxFiles = entries.filter((file) => file.endsWith('.mdx'))

    const posts = await Promise.all(
      mdxFiles.map(async (filename) => {
        const slug = filename.replace(/\.mdx$/, '')
        const raw = await fs.readFile(path.join(INSIGHTS_DIR, filename), 'utf8')
        const { data, content } = matter(raw)
        return {
          slug,
          frontmatter: data as InsightFrontmatter,
          content,
        }
      }),
    )

    return posts.sort(
      (a, b) =>
        new Date(b.frontmatter.publishedAt).getTime() -
        new Date(a.frontmatter.publishedAt).getTime(),
    )
  } catch {
    return []
  }
}

export async function getInsightBySlug(slug: string): Promise<InsightPost | null> {
  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return null
  }
  try {
    const filePath = path.join(INSIGHTS_DIR, `${slug}.mdx`)
    const raw = await fs.readFile(filePath, 'utf8')
    const { data, content } = matter(raw)
    return {
      slug,
      frontmatter: data as InsightFrontmatter,
      content,
    }
  } catch {
    return null
  }
}
