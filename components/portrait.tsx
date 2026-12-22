import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { PortraitStage } from '@/components/portrait-stage'

const EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp']

function findPublic(base: string) {
  for (const extension of EXTENSIONS) {
    const file = join(process.cwd(), 'public', `${base}${extension}`)
    if (existsSync(file)) return `/${base}${extension}`
  }
  return null
}

export function Portrait() {
  const profile = findPublic('profile') ?? '/logo.png'
  const dp = findPublic('dp') ?? '/logo.png'

  return <PortraitStage profileSrc={profile} dpSrc={dp} />
}