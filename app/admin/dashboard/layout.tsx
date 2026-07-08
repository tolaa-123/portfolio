'use client'

import { SessionProvider } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { signOut } from 'next-auth/react'
import { LayoutDashboard, LogOut } from 'lucide-react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut({ redirect: false })
    router.push('/admin/login')
  }

  return (
    <SessionProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <nav className="bg-white dark:bg-gray-800 border-b">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <Link href="/admin/dashboard" className="flex items-center gap-2 font-semibold">
                <LayoutDashboard className="h-5 w-5" />
                Admin Dashboard
              </Link>
              <div className="flex items-center gap-4">
                <Button asChild variant="ghost">
                  <Link href="/">View Site</Link>
                </Button>
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </div>
    </SessionProvider>
  )
}
