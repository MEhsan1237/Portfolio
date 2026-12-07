import { CheckCircle2 } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { MotionReveal } from '@/components/shared/MotionWrapper'
import { Card, CardContent } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { profileData } from '@/data/profile.data'

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 scroll-mt-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="About Me"
            title="Engineering software that scales cleanly from UI to database."
            description={profileData.aboutIntro}
          />
        </MotionReveal>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {profileData.aboutSections.map((block, index) => (
            <MotionReveal key={block.title} delay={index * 0.05} className="min-w-0">
              <Card className="h-full">
                <CardContent className="flex items-start gap-3.5 p-5 sm:p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {block.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {block.body}
                    </p>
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
