'use client'

import { useEffect, useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { DeclarationTable } from '@/components/dashboard/DeclarationTable'
import type { Declaration } from '@/components/dashboard/DeclarationTable'

const STATUSES = ['all', 'draft', 'validating', 'validated', 'submitted', 'accepted', 'rejected'] as const
const TYPES = ['all', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8'] as const
const PAGE_SIZE = 10

const inputStyle = {
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '13px',
  padding: '9px 14px',
  borderRadius: '10px',
  border: '1px solid rgba(12,23,24,0.12)',
  background: '#FFFFFF',
  color: '#0C1718',
  outline: 'none',
  transition: 'border-color 0.15s',
} as const

export default function DeclarationsPage() {
  const router = useRouter()
  const [declarations, setDeclarations] = useState<Declaration[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchDeclarations()
  }, [])

  async function fetchDeclarations() {
    try {
      const res = await fetch('/api/declarations')
      if (res.ok) {
        const data = await res.json()
        const decls: Declaration[] = (data.declarations || data || []).map((d: Record<string, unknown>) => ({
          id: d.id as string,
          reference: (d.reference || d.id) as string,
          type: (d.type || 'H1') as string,
          status: (d.status || 'draft') as Declaration['status'],
          date: (d.date || d.createdAt || new Date().toISOString()) as string,
          complianceScore: (d.complianceScore as number) ?? null,
        }))
        setDeclarations(decls)
      }
    } catch {
      // API not available
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this declaration?')) return
    try {
      await fetch(`/api/declarations/${id}`, { method: 'DELETE' })
      setDeclarations((prev) => prev.filter((d) => d.id !== id))
    } catch {
      // ignore
    }
  }

  const filtered = useMemo(() => {
    return declarations.filter((d) => {
      if (statusFilter !== 'all' && d.status !== statusFilter) return false
      if (typeFilter !== 'all' && d.type !== typeFilter) return false
      if (search && !d.reference.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [declarations, statusFilter, typeFilter, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  useEffect(() => {
    setPage(1)
  }, [search, statusFilter, typeFilter])

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '28px' }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: '24px',
            fontWeight: 700,
            color: '#0C1718',
            margin: 0,
          }}
        >
          Declarations
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '14px',
            color: 'rgba(12,23,24,0.50)',
            marginTop: '4px',
          }}
        >
          Manage and track all your customs declarations.
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '20px',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <input
          type="text"
          placeholder="Search by reference..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...inputStyle, width: '260px' }}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ ...inputStyle, cursor: 'pointer' }}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s === 'all' ? 'All Statuses' : s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          style={{ ...inputStyle, cursor: 'pointer' }}
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t === 'all' ? 'All Types' : t}
            </option>
          ))}
        </select>

        <div style={{ marginLeft: 'auto' }}>
          <button
            onClick={() => router.push('/dashboard/declarations/new')}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: '#ECF0F2',
              background: '#0C1718',
              padding: '10px 24px',
              borderRadius: '10px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            + New Declaration
          </button>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        {loading ? (
          <div
            style={{
              padding: '60px',
              textAlign: 'center',
              fontFamily: 'var(--font-sans), sans-serif',
              color: 'rgba(12,23,24,0.35)',
              fontSize: '14px',
            }}
          >
            Loading declarations...
          </div>
        ) : (
          <DeclarationTable
            declarations={paginated}
            showActions
            onDelete={handleDelete}
          />
        )}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '20px',
          }}
        >
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '12px',
              fontWeight: 600,
              color: page === 1 ? 'rgba(12,23,24,0.25)' : '#0C1718',
              background: 'transparent',
              border: '1px solid rgba(12,23,24,0.12)',
              borderRadius: '8px',
              padding: '6px 14px',
              cursor: page === 1 ? 'not-allowed' : 'pointer',
            }}
          >
            Previous
          </button>
          <span
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '12px',
              color: 'rgba(12,23,24,0.50)',
              padding: '0 8px',
            }}
          >
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '12px',
              fontWeight: 600,
              color: page === totalPages ? 'rgba(12,23,24,0.25)' : '#0C1718',
              background: 'transparent',
              border: '1px solid rgba(12,23,24,0.12)',
              borderRadius: '8px',
              padding: '6px 14px',
              cursor: page === totalPages ? 'not-allowed' : 'pointer',
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
