'use client'

import { usePathname } from 'next/navigation'
import Navbar from './Navbar'
import Footer from './Footer'

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  
  // Check if current route is admin or login
  const isAdminRoute = pathname?.startsWith('/admin')
  
  // Don't show Navbar and Footer on admin pages
  if (isAdminRoute) {
    return <>{children}</>
  }
  
  // Show Navbar and Footer on public pages
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  )
}
