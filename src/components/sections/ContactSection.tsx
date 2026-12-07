import { Download, FileText, Mail, MapPin } from 'lucide-react'
import Link from 'next/link'
import { ContactForm } from '@/components/forms/ContactForm'
import { Container } from '@/components/layout/Container'
import { GitHubIcon, LinkedInIcon } from '@/components/shared/BrandIcons'
import { MotionReveal } from '@/components/shared/MotionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteConfig } from '@/config/site.config'

export function ContactSection({ resumeAvailable = false }: { resumeAvailable?: boolean }) {
  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-16 sm:py-24 scroll-mt-24"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something reliable together."
            description="Have a Flutter product, full-stack web platform, or software engineering role in mind? Send a message directly."
          />
        </MotionReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-5 space-y-4 min-w-0">
            <Card>
              <CardContent className="space-y-5 p-5 sm:p-6">
                <div>
                  <Badge variant="success">Available for Work</Badge>
                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                    Direct Channels
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {siteConfig.availability}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4 text-sm">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-3 text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors min-w-0"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span className="truncate">{siteConfig.email}</span>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-3 text-[var(--text-secondary)] min-w-0">
                    <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span className="truncate">{siteConfig.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                  <Button asChild variant="secondary" size="sm">
                    <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </Button>
                  <Button asChild variant="secondary" size="sm">
                    <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">
                      <LinkedInIcon className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </a>
                  </Button>
                  {resumeAvailable ? (
                    <Button asChild variant="subtle" size="sm">
                      <a href={siteConfig.cv.downloadUrl} download={siteConfig.cv.downloadName}>
                        <Download className="h-4 w-4" />
                        <span>Download CV</span>
                      </a>
                    </Button>
                  ) : (
                    <Button asChild variant="subtle" size="sm">
                      <Link href={siteConfig.cv.previewRoute}>
                        <FileText className="h-4 w-4" />
                        <span>Resume / CV</span>
                      </Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7 min-w-0">
            <Card>
              <CardContent className="p-5 sm:p-6">
                <ContactForm />
              </CardContent>
            </Card>
          </MotionReveal>
        </div>
      </Container>
    </section>
  )
}
