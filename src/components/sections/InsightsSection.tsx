import { ArrowUpRight, BookOpen, Clock } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import {
  MotionHoverCard,
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from '@/components/shared/MotionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { InsightPost } from '@/types/insight.types'

export function InsightsSection({ posts }: { posts: InsightPost[] }) {
  return (
    <section id="insights" className="py-16 sm:py-24 scroll-mt-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Technical Insights"
            title="Engineering notes, architecture & lessons learned."
            description="Practical write-ups powered by MDX on Flutter Clean Architecture, hybrid Next.js routing, and responsive CSS engineering."
          />
        </MotionReveal>

        <MotionStaggerGroup stagger={0.07} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <MotionStaggerItem key={post.slug} className="min-w-0 h-full">
              <MotionHoverCard className="h-full">
                <Card hoverable className="group flex h-full flex-col">
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="accent">{post.frontmatter.category}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                        <Clock className="h-3.5 w-3.5" />
                        {post.frontmatter.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)] leading-snug">
                      <Link
                        href={`/insights/${post.slug}`}
                        className="hover:text-[var(--accent-primary)] transition-colors"
                      >
                        {post.frontmatter.title}
                      </Link>
                    </h3>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col">
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {post.frontmatter.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.frontmatter.tags.map((tag) => (
                        <Badge key={tag} variant="default">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 mt-5">
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {post.frontmatter.publishedAt}
                      </span>
                      <Link
                        href={`/insights/${post.slug}`}
                        className="group/link inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Read Article</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </MotionHoverCard>
            </MotionStaggerItem>
          ))}
        </MotionStaggerGroup>
      </Container>
    </section>
  )
}
