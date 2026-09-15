import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { linkHover } from '@/lib/site-styles'

type TextLinkProps = {
  href: string
  children: React.ReactNode
  icon?: LucideIcon
  iconSize?: number
  className?: string
  onClick?: () => void
}

export function TextLink({ href, children, icon: Icon, iconSize = 15, className, onClick }: TextLinkProps) {
  const classes = cn(
    'inline-flex items-center gap-2.5 border-b border-accent pb-2 font-sans text-xs text-accent',
    linkHover,
    className,
  )

  const content = (
    <>
      {children}
      {Icon ? <Icon size={iconSize} /> : null}
    </>
  )

  if (href.startsWith('/')) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <a href={href} onClick={onClick} className={classes}>
      {content}
    </a>
  )
}
