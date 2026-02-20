import React from 'react'
import './globals.css'
import { Header } from '@/components/header'
import { Inter } from 'next/font/google'
import { Footer } from '@/components/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Katalog',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <Header className={inter.className} />
        <main className={inter.className}>{children}</main>
        <Footer className={inter.className} />
      </body>
    </html>
  )
}
