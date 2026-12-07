import {
  Blocks,
  Cloud,
  Database,
  Layout,
  Plug,
  Server,
  Smartphone,
  Terminal,
  Wrench,
} from 'lucide-react'
import { Container } from '@/components/layout/Container'
import {
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from '@/components/shared/MotionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { skillGroupsData } from '@/data/skills.data'
import type { SkillGroupIconName } from '@/types/skill.types'

const SKILL_ICONS: Record<SkillGroupIconName, typeof Terminal> = {
  terminal: Terminal,
  smartphone: Smartphone,
  layout: Layout,
  server: Server,
  database: Database,
  cloud: Cloud,
  plug: Plug,
  blocks: Blocks,
  wrench: Wrench,
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24 scroll-mt-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Categorized stack & engineering fundamentals."
            description="Organized across languages, mobile, frontend, backend, databases, cloud services, APIs, architecture, and tooling."
          />
        </MotionReveal>

        <MotionStaggerGroup
          stagger={0.05}
          className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroupsData.map((group) => {
            const Icon = SKILL_ICONS[group.iconName]
            return (
              <MotionStaggerItem key={group.id} className="min-w-0 h-full">
                <Card className="group h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                          {group.title}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 px-3 py-2 transition-all duration-150 hover:translate-x-0.5 hover:border-[var(--accent-border)]"
                      >
                        <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                        <Badge variant={skill.focus === 'Core' ? 'accent' : 'default'}>
                          {skill.focus}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </MotionStaggerItem>
            )
          })}
        </MotionStaggerGroup>
      </Container>
    </section>
  )
}
