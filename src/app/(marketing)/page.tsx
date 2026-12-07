import { AboutSection } from '@/components/sections/AboutSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { EducationSection } from '@/components/sections/EducationSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { InsightsSection } from '@/components/sections/InsightsSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { JsonLd } from '@/components/shared/JsonLd'
import { buildProfilePageJsonLd } from '@/lib/seo'
import { fetchGitHubSummary } from '@/services/github.service'
import { getAllInsights } from '@/services/mdx.service'
import { getResumeFileStatus } from '@/services/resume.service'

export default async function HomePage() {
  const [githubSummary, insights, resumeStatus] = await Promise.all([
    fetchGitHubSummary(),
    getAllInsights(),
    getResumeFileStatus(),
  ])

  return (
    <>
      <JsonLd data={buildProfilePageJsonLd()} />
      <HeroSection github={githubSummary} resumeAvailable={resumeStatus.available} />
      <AboutSection />
      <ServicesSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <InsightsSection posts={insights} />
      <ContactSection resumeAvailable={resumeStatus.available} />
    </>
  )
}
