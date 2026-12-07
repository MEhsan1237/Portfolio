import { Mail } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/shared/BrandIcons'
import { primaryNavItems } from '@/config/navigation.config'
import { siteConfig } from '@/config/site.config'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start">
          <div className="min-w-0 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary)] font-display text-xs font-bold text-white">
                ME
              </span>
              <span className="font-display text-base font-bold text-[var(--text-primary)]">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              {siteConfig.role}
            </p>
            <p className="text-xs text-[var(--text-muted)]">{siteConfig.location}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Sections
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {primaryNavItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#education"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Education
                </Link>
              </li>
              <li>
                <Link
                  href="/#insights"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.cv.previewRoute}
                  className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Resume / CV
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Connect
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
          <p>© {year} {siteConfig.name}. Engineered with Next.js App Router & Clean Architecture.</p>
          <p>Dark · Light · System Theme</p>
        </div>
      </Container>
    </footer>
  )
}
