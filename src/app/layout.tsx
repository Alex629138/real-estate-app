import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import { Home, Search, Info, MenuSquareIcon, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Prime Builds',
  description: 'Find your dream home',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-20 py-4 flex justify-between items-center sticky">
            <Link href="/" className="text-2xl font-bold text-white text-outline-primary">
              Prime Builds
            </Link>
            <nav className="hidden lg:flex gap-6">
              <Link href="/" className="flex items-center gap-1">
                <Home className="w-4 h-4" />Home
              </Link>
              <Link href="/properties" className="flex items-center gap-1">
                <Search className="w-4 h-4" />Properties
              </Link>
              <Link href="/about" className="flex items-center gap-1">
                <Info className="w-4 h-4" />About
              </Link>
            </nav>
            <Button className='flex lg:hidden'><Menu/></Button>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-100 mt-12 py-8">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>© {new Date().getFullYear()} Real Estate App. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}