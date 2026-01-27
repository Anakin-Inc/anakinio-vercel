import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Anakin AI Demo',
  description: 'Web scraping, AI search, and data extraction powered by Anakin',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
