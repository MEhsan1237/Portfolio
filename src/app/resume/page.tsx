import type { Metadata } from 'next'
import { Container } from '@/components/layout/Container'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import { MotionPageEntrance } from '@/components/shared/MotionWrapper'
import { ResumeViewer } from '@/components/shared/ResumeViewer'
import { siteConfig } from '@/config/site.config'
import { getResumeFileStatus } from '@/services/resume.service'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Resume / CV',
  description: `View and download the official Curriculum Vitae of ${siteConfig.name} (${siteConfig.role}).`,
  alternates: {
    canonical: '/resume',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default async function ResumePage() {
  const resumeStatus = await getResumeFileStatus()

  return (
    <MotionPageEntrance>
      <section className="py-10 sm:py-16">
        <Container className="max-w-5xl">
          <Breadcrumbs
            items={[
              { label: 'Portfolio', href: '/' },
              { label: 'Resume / CV' },
            ]}
          />

          <div className="mb-8">
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Curriculum Vitae — {siteConfig.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
              {siteConfig.role}
            </p>
          </div>

          <ResumeViewer available={resumeStatus.available} sizeBytes={resumeStatus.sizeBytes} />
        </Container>
      </section>
    </MotionPageEntrance>
  )
}
