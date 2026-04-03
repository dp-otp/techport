import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Orbitron, JetBrains_Mono, Audiowide, DM_Serif_Display, Syne, Nunito, Outfit } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { ChatWidget } from '@/components/layout/ChatWidget'
import { Footer } from '@/components/layout/Footer'
import { SessionProvider } from '@/components/providers/SessionProvider'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-wordmark',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

const audiowide = Audiowide({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-hero',
})

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-display',
})

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-rounded',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-brand',
})

export const metadata: Metadata = {
  title: {
    default: 'Techport — Customs Declaration Automation for UK Trade',
    template: '%s | Techport',
  },
  description:
    'Customs declaration automation for UK importers and brokers. Upload trade documents, receive CDS-compliant XML in 60 seconds. HMRC Software Developer Programme member.',
  keywords: [
    'customs declarations',
    'CDS declarations',
    'HMRC customs',
    'EORI validation',
    'CPC codes',
    'trade compliance UK',
    'UK customs software',
    'customs brokerage automation',
    'CDS XML generation',
    'HMRC Software Developer Programme',
    'customs declaration service',
    'import export declarations',
    'WCO Data Model',
    'BTOM compliance',
    'UK Global Tariff',
  ],
  authors: [{ name: 'Techport Technologies Ltd' }],
  creator: 'Techport Technologies Ltd',
  metadataBase: new URL('https://techport.uk'),
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://techport.uk',
    siteName: 'Techport',
    title: 'Techport — Customs Declaration Automation',
    description: 'Upload trade documents, receive CDS-compliant declarations in 60 seconds. HMRC-recognised customs automation for UK importers, brokers, and freight forwarders.',
    images: [{ url: '/images/techport-branded.png', width: 1200, height: 630, alt: 'Techport — Customs Brokerage Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techport — Customs Declaration Automation',
    description: 'Upload trade documents, receive CDS-compliant declarations in 60 seconds.',
    images: ['/images/techport-branded.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: {
    canonical: 'https://techport.uk',
  },
  other: {
    'application/ld+json': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Techport',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Customs declaration automation platform for UK trade. Upload documents, generate CDS-compliant XML declarations, submit directly to HMRC.',
      url: 'https://techport.uk',
      author: { '@type': 'Organization', name: 'Techport Technologies Ltd', url: 'https://techport.uk' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: '10 free declarations' },
    }),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${orbitron.variable} ${jetbrainsMono.variable} ${audiowide.variable} ${dmSerifDisplay.variable} ${syne.variable} ${nunito.variable} ${outfit.variable}`}
    >
      <body>
        {/* Full-page grain overlay — 3.8% opacity SVG noise, multiply blend */}
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            pointerEvents: 'none',
            opacity: 0.038,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '220px 220px',
            mixBlendMode: 'multiply',
          }}
        />
        <SessionProvider>
          <Navbar />
          {children}
          <Footer />
          <ChatWidget />
        </SessionProvider>
      </body>
    </html>
  )
}
