import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'S.Bar — Search & Study' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900">
        <header className="border-b bg-white">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-6">
            <Link href="/" className="font-bold text-lg">S.Bar</Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/" className="hover:underline">Search</Link>
              <Link href="/exams" className="hover:underline">Exams</Link>
              <Link href="/dashboard" className="hover:underline">Dashboard</Link>
              <Link href="/auth" className="hover:underline">Sign in</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  )
}
