import { Analytics } from '@vercel/analytics/next'
import { Noto_Sans, Noto_Serif } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const serif = Noto_Serif({
  subsets: ['latin', 'latin-ext', 'cyrillic', 'greek', 'vietnamese'],
  variable: '--font-noto-serif',
  display: 'swap',
})

const sans = Noto_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-noto-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sakuraiakihiro.com'),
  title: 'Sakurai Akihiro',
  description:
    'Sakurai Akihiro is a writer and calligrapher. Essays, poems, and the occasional book, made slowly.',
  icons: '/logo.png',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f2f6f9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-serif">
        <SmoothScroll>{children}</SmoothScroll>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
