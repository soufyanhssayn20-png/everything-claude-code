import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Café Snack - Delicious Snacks & Beverages',
  description: 'Welcome to Café Snack, your favorite spot for delicious snacks, aromatic coffee, and cozy atmosphere.',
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