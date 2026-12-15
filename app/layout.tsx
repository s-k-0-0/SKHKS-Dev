import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo_Black, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-archivo-black',
  display: 'swap',
})

const siteTitle = 'Shree Krishna Hebbar K S | Android Engineer & Cloud Developer'
const siteDescription =
  'Portfolio of Shree Krishna Hebbar K S, a native Android engineer building Kotlin and Jetpack Compose apps, including the Remember Me birthday reminder on Google Play.'
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: ['Android developer', 'Kotlin', 'Jetpack Compose', 'Cloud Computing', 'Bengaluru', 'portfolio'],
  authors: [{ name: 'Shree Krishna Hebbar K S' }],
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  alternates: siteUrl ? { canonical: '/' } : undefined,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    locale: 'en_US',
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
  },
  icons: {
    icon: '/images/developer-icon.png',
    apple: '/images/developer-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2b1b3d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Shree Krishna Hebbar K S',
    alternateName: 'SKHKS',
    jobTitle: 'Native Android Engineer',
    description: siteDescription,
    email: 'skhks.dev@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://github.com/s-k-0-0',
      'https://www.linkedin.com/in/shree-krishna-hebbar-k-s',
      'https://play.google.com/store/apps/details?id=com.kax.rememberme',
    ],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Shree Krishna Hebbar K S Portfolio',
    description: siteDescription,
    ...(siteUrl ? { url: siteUrl } : {}),
  }

  const rememberMeSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Remember Me',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Android',
    description:
      'A local birthday reminder app built with Kotlin and Jetpack Compose. It stores birthdays, notes, gift ideas, and reminder preferences on the device.',
    author: {
      '@type': 'Person',
      name: 'Shree Krishna Hebbar K S',
    },
    downloadUrl: 'https://play.google.com/store/apps/details?id=com.kax.rememberme',
  }

  return (
    <html lang="en" className={`${inter.variable} ${archivoBlack.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema, rememberMeSchema]),
          }}
        />
      </head>
      <body className="bg-paper font-sans text-ink antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
