'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
}

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: '◫' },
  { href: '/dashboard/declarations', label: 'Declarations', icon: '☰' },
  { href: '/dashboard/declarations/new', label: 'New Declaration', icon: '+' },
  { href: '/dashboard/profile', label: 'Profile', icon: '◉' },
]

const sidebarStyle: CSSProperties = {
  width: '240px',
  minHeight: '100vh',
  background: '#0C1718',
  display: 'flex',
  flexDirection: 'column',
  position: 'fixed',
  top: 0,
  left: 0,
  bottom: 0,
  zIndex: 40,
}

const logoStyle: CSSProperties = {
  padding: '28px 24px 24px',
  fontFamily: 'var(--font-wordmark), sans-serif',
  fontSize: '18px',
  fontWeight: 700,
  letterSpacing: '0.12em',
  color: '#ECF0F2',
  textDecoration: 'none',
  display: 'block',
  borderBottom: '1px solid rgba(236,240,242,0.08)',
}

const navLinkBase: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '11px 24px',
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '13.5px',
  fontWeight: 500,
  color: 'rgba(236,240,242,0.50)',
  textDecoration: 'none',
  borderRadius: '0',
  transition: 'color 0.15s, background 0.15s',
}

const navLinkActive: CSSProperties = {
  ...navLinkBase,
  color: '#ECF0F2',
  background: 'rgba(31,138,142,0.12)',
  borderRight: '2px solid #1F8A8E',
}

const userBlockStyle: CSSProperties = {
  marginTop: 'auto',
  padding: '20px 24px',
  borderTop: '1px solid rgba(236,240,242,0.08)',
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('techport_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        // invalid — redirect to login
        router.push('/Login')
        return
      }
    } else {
      // For demo: create a mock user so the dashboard works
      const mockUser: User = {
        id: 'demo-user-1',
        name: 'Demo User',
        email: 'demo@techport.uk',
      }
      localStorage.setItem('techport_user', JSON.stringify(mockUser))
      setUser(mockUser)
    }
    setLoading(false)
  }, [router])

  const handleSignOut = () => {
    localStorage.removeItem('techport_user')
    localStorage.removeItem('techport_token')
    router.push('/Login')
  }

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ECF0F2',
          fontFamily: 'var(--font-sans), sans-serif',
          color: 'rgba(12,23,24,0.35)',
          fontSize: '14px',
        }}
      >
        Loading...
      </div>
    )
  }

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard'
    return pathname.startsWith(href)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#ECF0F2' }}>
      {/* Sidebar */}
      <aside style={sidebarStyle}>
        <Link href="/dashboard" style={logoStyle}>
          TECHPORT
        </Link>

        <nav style={{ padding: '16px 0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={isActive(item.href) ? navLinkActive : navLinkBase}
            >
              <span style={{ fontSize: '16px', width: '20px', textAlign: 'center', opacity: 0.7 }}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User block */}
        <div style={userBlockStyle}>
          <div
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: '#ECF0F2',
              marginBottom: '2px',
            }}
          >
            {user?.name || 'User'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '11.5px',
              color: 'rgba(236,240,242,0.40)',
              marginBottom: '14px',
            }}
          >
            {user?.email || ''}
          </div>
          <button
            onClick={handleSignOut}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '12px',
              fontWeight: 600,
              color: 'rgba(236,240,242,0.45)',
              background: 'rgba(236,240,242,0.06)',
              border: '1px solid rgba(236,240,242,0.10)',
              borderRadius: '8px',
              padding: '7px 16px',
              cursor: 'pointer',
              width: '100%',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(236,240,242,0.10)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(236,240,242,0.06)' }}
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main
        style={{
          marginLeft: '240px',
          flex: 1,
          minHeight: '100vh',
          padding: '32px 40px',
        }}
      >
        {children}
      </main>
    </div>
  )
}
