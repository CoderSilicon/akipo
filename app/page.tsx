import { ContactPanel } from '@/components/contact-panel'
import { HazeField } from '@/components/haze-field'
import { Hero } from '@/components/hero'
import { ScrollProgress } from '@/components/scroll-progress'
import { Section } from '@/components/section'
import { SiteFooter } from '@/components/site-footer'
import { WorksSection } from '@/components/works-section'
import { about, notes } from '@/lib/site-data'

export default function Page() {
  return (
    <>
      <HazeField />
      <ScrollProgress />

      <Hero />

      <Section id="about">
        <div className="flex flex-col gap-[clamp(18px,2.6vh,32px)]">
          {about.map((paragraph) => (
            <p
              key={paragraph.slice(0, 12)}
              className="text-[clamp(16px,1.35vw,20px)] leading-[1.65] text-ink"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <WorksSection />

      <Section id="notes">
        <div className="flex flex-col gap-[clamp(26px,4vh,54px)]">
          {notes.map((note) => (
            <p
              key={note.slice(0, 12)}
              className="font-display text-[clamp(24px,2.9vw,44px)] leading-[1.18] tracking-[-0.02em] text-ink text-balance"
            >
              {note}
            </p>
          ))}
        </div>
      </Section>

      <ContactPanel />
    </>
  )
}
