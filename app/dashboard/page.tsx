'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { DashboardCard } from '@/components/dashboard/DashboardCard'
import { DeclarationTable } from '@/components/dashboard/DeclarationTable'
import type { Declaration } from '@/components/dashboard/DeclarationTable'

interface Stats {
  total: number
  validated: number
  submitted: number
  accepted: number
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ name: string } | null>(null)
  const [stats, setStats] = useState<Stats>({ total: 0, validated: 0, submitted: 0, accepted: 0 })
  const [recent, setRecent] = useState<Declaration[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('techport_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch { /* ignore */ }
    }

    fetchData()
  }, [])

  async function fetchData() {
    try {
      const res = await fetch('/api/declarations')
      if (res.ok) {
        const data = await res.json()
        const decls: Declaration[] = (data.declarations || data || []).map((d: Record<string, unknown>) => ({
          id: d.id,
          reference: d.reference || d.id,
          type: d.type || 'H1',
          status: d.status || 'draft',
          date: d.date || d.createdAt || new Date().toISOString(),
          complianceScore: d.complianceScore ?? null,
        }))

        setStats({
          total: decls.length,
          validated: decls.filter((d) => d.status === 'validated').length,
          submitted: decls.filter((d) => d.status === 'submitted').length,
          accepted: decls.filter((d) => d.status === 'accepted').length,
        })
        setRecent(decls.slice(0, 5))
      }
    } catch {
      // API not available — show empty state
    } finally {
      setLoading(false)
    }
  }

  const userName = user?.name || 'User'

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '32px' }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: '28px',
            fontWeight: 700,
            color: '#0C1718',
            margin: 0,
          }}
        >
          Welcome back, {userName}
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '14px',
            color: 'rgba(12,23,24,0.50)',
            marginTop: '6px',
          }}
        >
          Here is an overview of your customs declarations.
        </p>
      </motion.div>

      {/* Stat cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginBottom: '36px',
        }}
      >
        <DashboardCard
          icon={<span>☰</span>}
          value={loading ? '--' : stats.total}
          label="Total Declarations"
          delay={0}
        />
        <DashboardCard
          icon={<span style={{ color: '#1F8A8E' }}>✓</span>}
          value={loading ? '--' : stats.validated}
          label="Validated"
          delay={0.08}
        />
        <DashboardCard
          icon={<span style={{ color: '#B8923A' }}>↗</span>}
          value={loading ? '--' : stats.submitted}
          label="Submitted"
          delay={0.16}
        />
        <DashboardCard
          icon={<span style={{ color: '#16A34A' }}>◉</span>}
          value={loading ? '--' : stats.accepted}
          label="Accepted"
          delay={0.24}
        />
      </div>

      {/* Quick actions */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '28px' }}>
        <Link
          href="/dashboard/declarations/new"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '13px',
            fontWeight: 600,
            color: '#ECF0F2',
            background: '#0C1718',
            padding: '10px 24px',
            borderRadius: '10px',
            textDecoration: 'none',
            border: 'none',
            cursor: 'pointer',
            transition: 'opacity 0.15s',
          }}
        >
          + New Declaration
        </Link>
        <Link
          href="/dashboard/declarations"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '13px',
            fontWeight: 600,
            color: '#0C1718',
            background: 'transparent',
            padding: '10px 24px',
            borderRadius: '10px',
            textDecoration: 'none',
            border: '1px solid rgba(12,23,24,0.12)',
            cursor: 'pointer',
          }}
        >
          View All Declarations
        </Link>
      </div>

      {/* Recent declarations */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3 }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: '18px',
            fontWeight: 600,
            color: '#0C1718',
            marginBottom: '16px',
          }}
        >
          Recent Declarations
        </h2>
        <DeclarationTable declarations={recent} />
      </motion.div>
    </div>
  )
}
