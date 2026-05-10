import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Subscription Health Score',
  description: 'Health score for your recurring subscriptions. Analyze usage patterns to predict subscription cancellation risk.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="acf822d6-6442-431c-94e8-0c4d59132cac"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
