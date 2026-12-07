import { Briefcase, MapPin } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { MotionReveal, MotionTimelineLine } from '@/components/shared/MotionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { experienceData } from '@/data/experience.data'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-16 sm:py-24 scroll-mt-24"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Experience"
            title="Engineering timeline & verified roles."
            description="Structured timeline reflecting verified work and current engineering responsibilities."
          />
        </MotionReveal>

        <div className="relative space-y-6">
          <MotionTimelineLine className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--border-strong)] to-transparent sm:left-[19px]" />
          {experienceData.map((item, index) => (
            <MotionReveal key={item.id} delay={index * 0.05} className="relative pl-10 sm:pl-14 min-w-0">
              <span
                aria-hidden="true"
                className="absolute left-2 top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)] sm:left-2.5 sm:h-5 sm:w-5"
              >
                {item.current ? (
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                ) : null}
              </span>

              <Card hoverable>
                <CardContent className="p-5 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                        {item.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                          <Briefcase className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Badge variant={item.current ? 'accent' : 'default'}>{item.period}</Badge>
                      <Badge variant="outline">{item.type}</Badge>
                      {item.verifiedFromCv === false ? (
                        <Badge variant="default">Sync with CV</Badge>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {item.technologies.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
