import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/hero'
import { AboutSection } from '@/components/sections/about'
import { ExperienceSection } from '@/components/sections/experience'
import { SkillsSection } from '@/components/sections/skills'
import { ProjectsSection } from '@/components/sections/projects'
import { CaseStudiesSection } from '@/components/sections/case-studies'
import { BlogsSection } from '@/components/sections/blogs'
import { ContactSection } from '@/components/sections/contact-static'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <CaseStudiesSection />
      <BlogsSection />
      <ContactSection />
    </div>
  )
}
