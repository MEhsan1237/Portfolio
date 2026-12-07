import {
  ArrowDownRight,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  Smartphone,
  Terminal,
} from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import {
  HeroAmbientGlow,
  HeroCardFloat,
  HeroScrollCue,
} from '@/components/sections/HeroMotion'
import { GitHubIcon, LinkedInIcon } from '@/components/shared/BrandIcons'
import { CvModal } from '@/components/shared/CvModal'
import { MotionStaggerGroup, MotionStaggerItem } from '@/components/shared/MotionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/config/site.config'
import { profileData } from '@/data/profile.data'
import type { GitHubProfileSummary } from '@/types/api.types'

export function HeroSection({
  github,
  resumeAvailable,
}: {
  github: GitHubProfileSummary
  resumeAvailable: boolean
}) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] py-14 sm:py-20 lg:py-24 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <HeroAmbientGlow />

      <Container className="relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <MotionStaggerGroup immediate stagger={0.07} className="lg:col-span-7 min-w-0">
            <MotionStaggerItem>
              <Badge variant="accent" className="mb-4">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{profileData.availabilityBadge}</span>
              </Badge>
            </MotionStaggerItem>

            <MotionStaggerItem>
              <p className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                {profileData.name}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-mono text-[var(--accent-primary)]">
                {profileData.roleTitle}
              </p>
            </MotionStaggerItem>

            <MotionStaggerItem>
              <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1]">
                {profileData.heroHeadlinePrefix}{' '}
                <span className="bg-gradient-to-r from-[var(--accent-primary)] to-fuchsia-500 bg-clip-text text-transparent">
                  {profileData.heroHeadlineAccent}
                </span>
              </h1>
            </MotionStaggerItem>

            <MotionStaggerItem>
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {profileData.heroSubtitle}
              </p>
            </MotionStaggerItem>

            <MotionStaggerItem>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="group">
                  <Link href="/#projects">
                    <span>View Projects</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </Link>
                </Button>

                <CvModal available={resumeAvailable} triggerLabel="View CV" />

                {resumeAvailable ? (
                  <Button asChild variant="subtle" size="lg">
                    <a href={siteConfig.cv.downloadUrl} download={siteConfig.cv.downloadName}>
                      <Download className="h-4 w-4" />
                      <span>Download CV</span>
                    </a>
                  </Button>
                ) : (
                  <Button asChild variant="subtle" size="lg">
                    <Link href={siteConfig.cv.previewRoute}>
                      <FileText className="h-4 w-4" />
                      <span>Resume Page</span>
                    </Link>
                  </Button>
                )}

                <Button asChild variant="ghost" size="lg">
                  <Link href="/#contact">
                    <Mail className="h-4 w-4" />
                    <span>Contact Me</span>
                  </Link>
                </Button>
              </div>
            </MotionStaggerItem>

            <MotionStaggerItem>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-all"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-all"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={siteConfig.socials.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-all"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Fiverr</span>
                </a>
                <a
                  href={siteConfig.socials.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-all"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Upwork</span>
                </a>
              </div>
            </MotionStaggerItem>
          </MotionStaggerGroup>

          <div className="lg:col-span-5 min-w-0">
            <HeroCardFloat>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent-border)]">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <Terminal className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                      Engineering Highlights
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] truncate">
                      Clean Architecture · MVVM · Full-Stack
                    </p>
                  </div>
                </div>
                <Badge variant="success">Production Focus</Badge>
              </div>

              <div className="mt-4 space-y-3">
                {profileData.roleHighlights.map((item, idx) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl bg-[var(--bg-elevated)] p-3.5"
                  >
                    {idx === 0 ? (
                      <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    ) : (
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] break-words">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <GitHubIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                  {github.source === 'live' ? (
                    <span>
                      <strong className="text-[var(--text-primary)]">{github.publicRepos}</strong>{' '}
                      public repos ·{' '}
                      <strong className="text-[var(--text-primary)]">{github.followers}</strong>{' '}
                      followers
                    </span>
                  ) : (
                    <span>Open-source repositories on GitHub</span>
                  )}
                </div>
                <a
                  href={github.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  @{github.username} →
                </a>
              </div>
              </div>
            </HeroCardFloat>
          </div>
        </div>
        <HeroScrollCue />
      </Container>
    </section>
  )
}
