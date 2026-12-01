import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './majobela-home.css'
import { StoreShell } from '@/components/store-shell'

export const metadata: Metadata = {
  title: 'MAJOBELA — Clothing & Essentials',
  description: 'Explore MAJOBELA T-shirts in sizes XS through 3XL, alongside the panel cap collection.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/products/white-front.png" />
        <link rel="preload" as="image" href="/products/black-front.png" />
        <link rel="preload" as="image" href="/products/panel-cap-blue-front.png" />
        <link rel="preload" as="image" href="/products/panel-cap-red-front.png" />
      </head>
      <body className="antialiased">
        <StoreShell>{children}</StoreShell>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
