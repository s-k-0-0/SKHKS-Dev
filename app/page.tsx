import { BrandBannerSection } from '@/components/brand-banner-section'
import { ContactSection } from '@/components/contact-section'
import { CursorBuddy } from '@/components/cursor-buddy'
import { EducationSection } from '@/components/education-section'
import { HeroSection } from '@/components/hero-section'
import { IntroScene } from '@/components/intro-scene'
import { ProcessSection } from '@/components/process-section'
import { ProjectsSection } from '@/components/projects-section'
import { Reveal } from '@/components/reveal'
import { ScrollProgress } from '@/components/scroll-progress'
import { ServicesMarquee } from '@/components/services-marquee'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SkillsSection } from '@/components/skills-section'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-sun focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <CursorBuddy />
      <IntroScene />
      <SiteHeader />
      <main id="main">
        <Reveal variant="none">
          <HeroSection />
        </Reveal>
        <ServicesMarquee />
        <BrandBannerSection />
        <ProcessSection />
        <Reveal>
          <ProjectsSection />
        </Reveal>
        <Reveal>
          <SkillsSection />
        </Reveal>
        <Reveal>
          <EducationSection />
        </Reveal>
        <Reveal>
          <ContactSection />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  )
}
