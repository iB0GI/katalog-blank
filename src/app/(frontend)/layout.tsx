import React from 'react'
import './globals.css'
import { SiennaLoader } from '@/components/sienna-loader'
import { Header } from '@/components/header'
import { Inter } from 'next/font/google'
import { Footer } from '@/components/footer'
import type { Metadata } from 'next'

// Prevents prerender at build time — DB (postgres.railway.internal) is unreachable during Railway build
export const dynamic = 'force-dynamic'

const inter = Inter({ subsets: ['latin'] })

const siteName = 'Katalog'
const siteDescription =
  'Katalog prava i usluga za osobe s invaliditetom Karlovačke županije. Pretražite prava i usluge ili filtrirajte po mjestu prebivališta.'

const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'hr_HR',
    siteName,
    title: siteName,
    description: siteDescription,
    url: '/',
  },
  twitter: {
    card: 'summary',
    title: siteName,
    description: siteDescription,
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="hr">
      <body>
        <SiennaLoader />
        <a href="#main-content" className="skip-link">
          Preskoči na sadržaj
        </a>
        <Header className={inter.className} />
        <main id="main-content" className={inter.className} tabIndex={-1}>
          {children}
        </main>
        <Footer className={inter.className} />
      </body>
    </html>
  )
}
