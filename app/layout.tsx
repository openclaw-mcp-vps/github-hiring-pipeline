import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GitHub Hiring Pipeline — Turn GitHub Activity Into Hiring Pipeline',
  description: 'Identify top developers based on commit patterns, contribution quality, and project involvement for smarter recruitment outreach.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5599a114-8c49-42ca-98d1-798e6799907e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
