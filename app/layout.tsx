import { Analytics } from '@vercel/analytics/next'
import {
  Caveat,
  Fraunces,
  IBM_Plex_Mono,
  Instrument_Serif,
  Sora,
  Space_Grotesk,
} from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-instrument',
  display: 'swap',
})

const space = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://akihiro.works'),
  title: 'Akihiro',
  description:
    'This portfolio is about, a person named `Akihiro` who happnes to be a storyteller, poet, learner, and music lover and much more, just doesnt want to reveal. But you can still see a quick glimpse of personality of that creature.',
  icons: '/ico.png',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ddefc9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrument.variable} ${space.variable} ${sora.variable} ${mono.variable} ${caveat.variable}`}
    >
      <body className="font-serif">
        <SmoothScroll>{children}</SmoothScroll>
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
