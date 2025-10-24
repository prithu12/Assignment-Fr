import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Editable HTML Poster',
  description: 'A web application for editing HTML posters visually',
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
