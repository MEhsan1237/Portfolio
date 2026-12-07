import { Award, GraduationCap } from 'lucide-react'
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
import { educationData } from '@/data/education.data'

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-16 sm:py-24 scroll-mt-24"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Education & Certifications"
            title="Academic background & verified credentials."
            description="Degree, institution, study duration, and certifications synced directly with verified CV records."
          />
        </MotionReveal>

        <MotionStaggerGroup stagger={0.07} className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {educationData.map((item) => {
            const Icon = item.credentialType === 'Degree' ? GraduationCap : Award
            return (
              <MotionStaggerItem key={item.id} className="min-w-0 h-full">
                <MotionHoverCard className="h-full">
                  <Card className="group flex h-full flex-col transition-colors duration-200 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-glow)]">
                    <CardHeader>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <Badge variant="accent">{item.period}</Badge>
                          {item.verifiedFromCv === false ? (
                            <Badge variant="default">Sync with CV</Badge>
                          ) : null}
                        </div>
                      </div>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {item.credentialType}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[var(--accent-primary)]">
                        {item.institution}
                      </p>
                    </CardHeader>

                    <CardContent className="flex flex-1 flex-col">
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {item.summary}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </MotionHoverCard>
              </MotionStaggerItem>
            )
          })}
        </MotionStaggerGroup>
      </Container>
    </section>
  )
}
