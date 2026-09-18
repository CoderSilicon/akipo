import Link from 'next/link'
import { linkHover } from '@/lib/site-styles'

export function SiteFooter() {
  return (
    <footer className="flex min-h-25 items-center justify-between font-sans text-[10px] tracking-[0.03em] text-muted max-[760px]:flex-wrap max-[760px]:gap-3.75">
      <span>© 2025 Sakurai Akihiro</span>
      <span className="max-[760px]:hidden">Leave space.</span>
      <Link className={linkHover} href="/#top">
        Back to top ↑
      </Link>
    </footer>
  )
}
