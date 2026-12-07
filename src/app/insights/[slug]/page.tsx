import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { mdxComponents } from '@/components/insights/MdxComponents'
import { Container } from '@/components/layout/Container'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import { JsonLd } from '@/components/shared/JsonLd'
import { MotionPageEntrance } from '@/components/shared/MotionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/config/site.config'
import { buildInsightArticleJsonLd } from '@/lib/seo'
import { getAllInsights, getInsightBySlug } from '@/services/mdx.service'

interface InsightPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getAllInsights()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getInsightBySlug(slug)
  if (!post) return { title: 'Insight Not Found' }

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    alternates: {
      canonical: `/insights/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `${siteConfig.url}/insights/${post.slug}`,
      title: post.frontmatter.title,
      description: post.frontmatter.excerpt,
      publishedTime: post.frontmatter.publishedAt,
    },
  }
}

export default async function InsightArticlePage({ params }: InsightPageProps) {
  const { slug } = await params
  const post = await getInsightBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <MotionPageEntrance>
      <article className="py-10 sm:py-16">
      <JsonLd data={buildInsightArticleJsonLd(post)} />
      <Container className="max-w-4xl">
        <Breadcrumbs
          items={[
            { label: 'Portfolio', href: '/' },
            { label: 'Insights', href: '/#insights' },
            { label: post.frontmatter.title },
          ]}
        />

        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
            <Badge variant="accent">{post.frontmatter.category}</Badge>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {post.frontmatter.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.frontmatter.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
            {post.frontmatter.title}
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {post.frontmatter.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {post.frontmatter.tags.map((tag) => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)] min-w-0">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
              },
            }}
          />
        </div>

        <div className="mt-8">
          <Button asChild variant="secondary" size="md">
            <Link href="/#insights">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Technical Insights</span>
            </Link>
          </Button>
        </div>
      </Container>
    </article>
    </MotionPageEntrance>
  )
}
