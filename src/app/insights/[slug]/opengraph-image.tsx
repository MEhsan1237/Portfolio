import { ImageResponse } from 'next/og'
import { siteConfig } from '@/config/site.config'
import { getInsightBySlug } from '@/services/mdx.service'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function InsightOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getInsightBySlug(slug)

  const title = post?.frontmatter.title ?? 'Technical Engineering Insights'
  const category = post?.frontmatter.category ?? 'Engineering'
  const readTime = post?.frontmatter.readTime ?? 'Article'

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0B0B10',
          color: '#F4F4F8',
          padding: '64px',
          border: '2px solid rgba(168, 85, 247, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: '24px', color: '#C084FC', fontWeight: 600 }}>
            {siteConfig.name} · Technical Insights
          </div>
          <div
            style={{
              padding: '8px 18px',
              borderRadius: '999px',
              backgroundColor: 'rgba(168, 85, 247, 0.16)',
              border: '1px solid rgba(192, 132, 252, 0.35)',
              color: '#E9D5FF',
              fontSize: '20px',
            }}
          >
            {category}
          </div>
        </div>

        <div style={{ fontSize: '50px', fontWeight: 700, lineHeight: 1.15 }}>{title}</div>

        <div style={{ fontSize: '22px', color: '#A1A1B5' }}>
          {readTime} · {siteConfig.role}
        </div>
      </div>
    ),
    size,
  )
}
