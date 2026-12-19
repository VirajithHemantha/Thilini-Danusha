import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter, Great_Vibes, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import './enhancements.css'

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif'
})

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: '400',
  variable: '--font-script'
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant'
})

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-sans'
})

const SITE_URL = 'https://thilini-danusha-wedding.vercel.app'
const TITLE = 'Thilini & Danusha | Wedding Invitation'
const DESCRIPTION = 'Join us as we celebrate our wedding on Monday, 18 January 2027 at Hotel Aknara Water Front, Panadura.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Thilini & Danusha',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-image.jpg?v=2', width: 1200, height: 630, alt: 'The wedding of Thilini & Danusha — 18.01.2027, Hotel Aknara Water Front, Panadura' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.jpg?v=2'],
  },
}

export const viewport: Viewport = {
  themeColor: '#D4AF37',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable} ${greatVibes.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
