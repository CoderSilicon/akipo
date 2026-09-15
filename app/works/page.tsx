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
        <div className="mb-[76px] max-w-[640px] max-[760px]:mb-[55px]">
          <h1 className={cn(sectionHeading, 'mb-[34px]')}>
            Works by
            <br />
            <em>{author.name}.</em>
          </h1>
          <p className="text-[17px] leading-[1.75] text-muted">
            I wrote and am writing many things all at once. Here's maybe a brief of few of them. Hope you'll like it! :D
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
