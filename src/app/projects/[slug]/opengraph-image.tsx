import { ImageResponse } from 'next/og'
import { siteConfig } from '@/config/site.config'
import { getProjectBySlug } from '@/data/projects.data'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  const title = project?.title ?? 'Software Engineering Case Study'
  const tagline = project?.tagline ?? siteConfig.role
  const tags = project?.technologies.slice(0, 4) ?? ['Flutter', 'React', 'Next.js']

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
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#7C3AED',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            ME
          </div>
          <div style={{ fontSize: '24px', color: '#C084FC', fontWeight: 600 }}>
            {siteConfig.name} · Case Study
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '54px', fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontSize: '26px', color: '#A1A1B5', lineHeight: 1.4 }}>{tagline}</div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                padding: '10px 20px',
                borderRadius: '999px',
                backgroundColor: 'rgba(168, 85, 247, 0.16)',
                border: '1px solid rgba(192, 132, 252, 0.35)',
                color: '#E9D5FF',
                fontSize: '20px',
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
