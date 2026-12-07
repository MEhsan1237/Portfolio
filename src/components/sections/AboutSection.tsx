import { CheckCircle2 } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import {
  MotionHoverCard,
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from '@/components/shared/MotionWrapper'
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

        <MotionStaggerGroup stagger={0.07} className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {profileData.aboutSections.map((block) => (
            <MotionStaggerItem key={block.title} className="min-w-0 h-full">
              <MotionHoverCard className="h-full">
                <Card className="group h-full transition-colors duration-200 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-glow)]">
                  <CardContent className="flex items-start gap-3.5 p-5 sm:p-6">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110" />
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
              </MotionHoverCard>
            </MotionStaggerItem>
          ))}
        </MotionStaggerGroup>
      </Container>
    </section>
  )
}
