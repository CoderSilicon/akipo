import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

type SiteShellProps = {
  children: React.ReactNode
  id?: string
}

export function SiteShell({ children, id }: SiteShellProps) {
  return (
    <main
      className="w-full px-[7vw] max-[1000px]:px-[5vw] max-[760px]:px-[24px]"
      id={id}
    >
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  )
}
