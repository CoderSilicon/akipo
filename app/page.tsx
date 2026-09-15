import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { HeroSection } from '@/components/hero-section'
import { SiteShell } from '@/components/site-shell'
import { WhoAmISection } from '@/components/who-i-am-section'
import { WorksSection } from '@/components/work-section'
import { WordsSection } from '@/components/words-section'

export default function Page() {
  return (
    <SiteShell id="top">
      <HeroSection />
      <WhoAmISection />
      <AboutSection />
      <WorksSection />
      <WordsSection />
      <ContactSection />
    </SiteShell>
  )
}
