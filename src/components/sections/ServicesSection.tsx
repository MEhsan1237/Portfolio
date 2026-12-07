import {
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
  Smartphone,
  TabletSmartphone,
  Wrench,
} from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { MotionReveal } from '@/components/shared/MotionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { servicesData } from '@/data/services.data'
import type { ServiceIconName } from '@/types/experience.types'

const SERVICE_ICONS: Record<ServiceIconName, typeof Smartphone> = {
  smartphone: Smartphone,
  tablet: TabletSmartphone,
  layers: Layers,
  code: Code2,
  server: Server,
  cloud: Cloud,
  database: Database,
  wrench: Wrench,
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-16 sm:py-24 scroll-mt-24"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Services"
            title="Engineering capabilities across mobile, web & backend."
            description="Practical services backed by clean codebases, strong architecture, and measurable reliability."
          />
        </MotionReveal>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName]
            return (
              <MotionReveal key={service.id} delay={index * 0.03} className="min-w-0">
                <Card hoverable className="flex h-full flex-col">
                  <CardHeader>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 font-display text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                      {service.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {service.description}
                    </p>

                    <p className="mt-3 text-xs font-medium text-[var(--accent-primary)]">
                      {service.valueProposition}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4 mt-4">
                      {service.technologies.map((tech) => (
                        <Badge key={tech} variant="default">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </MotionReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
