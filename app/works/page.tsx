import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'
import { WorkList } from '@/components/work-list'
import { author, works } from '@/lib/site-data'
import { kanjiLabel, linkHover, sectionHeading, sectionPadding } from '@/lib/site-styles'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Works — Sakurai Akihiro',
  description: `Published books, essays, calligraphy, and translations by ${author.name}.`,
}

export default function WorksPage() {
  return (
    <SiteShell>
      <section className={cn(sectionPadding, 'border-b border-line')}>
        <div className="mb-12 max-w-[640px] max-[760px]:mb-8">
          <p className="mb-4 font-sans text-[11px] font-medium tracking-[0.16em] text-muted uppercase flex items-center gap-3">
            <span className="h-px w-6 bg-accent/15" aria-hidden /> Archive — 2019–2025
          </p>
          <h1 className={cn(sectionHeading, 'mb-5')}>
            Works by
            <br />
            <em>{author.name}.</em>
          </h1>
          <p className="max-w-[54ch] text-[clamp(14px,1.3vw,16px)] leading-[1.65] tracking-[-0.01em] text-ink text-pretty">
            Poems, translations, essays & ink. A brief shelf of what I&apos;ve made — and what I&apos;m making now.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 border-l-2 border-ink pl-3 font-sans text-[12px] leading-[1.6] tracking-[0.02em] text-muted">
            <span className="font-medium tracking-[0.08em] uppercase text-ink text-[10px]">New</span>
            <span><em className="not-italic text-ink">First Sight</em> — a poem on first glances · 2025</span>
          </p>
        </div>
        <WorkList items={works} variant="full" />
        <p className="mt-12 font-sans text-xs text-muted">
          <Link href="/" className={cn('text-accent', linkHover)}>
            ← Back to home
          </Link>
        </p>
      </section>
    </SiteShell>
  )
}
