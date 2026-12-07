import { ImageResponse } from 'next/og'
import { siteConfig } from '@/config/site.config'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function RootOpenGraphImage() {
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
          border: '2px solid rgba(168, 85, 247, 0.35)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              backgroundColor: '#7C3AED',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            ME
          </div>
          <div style={{ fontSize: '24px', color: '#C084FC', fontWeight: 600 }}>
            {siteConfig.name}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '56px', fontWeight: 700, lineHeight: 1.1 }}>
            Software Engineer
          </div>
          <div style={{ fontSize: '30px', color: '#E9D5FF', fontWeight: 600 }}>
            Flutter Developer · Full-Stack Web Developer
          </div>
          <div style={{ fontSize: '22px', color: '#A1A1B5', lineHeight: 1.4 }}>
            Clean Architecture · MVVM · React · Next.js · TypeScript · Node.js · Firebase · Supabase
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          {['Mobile Apps', 'Full-Stack Web', 'REST APIs', 'Clean Architecture'].map((pill) => (
            <div
              key={pill}
              style={{
                padding: '10px 20px',
                borderRadius: '999px',
                backgroundColor: 'rgba(168, 85, 247, 0.16)',
                border: '1px solid rgba(192, 132, 252, 0.35)',
                color: '#E9D5FF',
                fontSize: '20px',
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
