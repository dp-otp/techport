'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { StatusBadge } from './StatusBadge'
import type { CSSProperties } from 'react'

export interface Declaration {
  id: string
  reference: string
  type: string
  status: 'draft' | 'validating' | 'validated' | 'submitted' | 'accepted' | 'rejected'
  date: string
  complianceScore: number | null
}

interface DeclarationTableProps {
  declarations: Declaration[]
  showActions?: boolean
  onDelete?: (id: string) => void
  style?: CSSProperties
}

const cellBase: CSSProperties = {
  padding: '14px 16px',
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '13px',
  color: '#0C1718',
  borderBottom: '1px solid rgba(12,23,24,0.06)',
  whiteSpace: 'nowrap',
}

const headerBase: CSSProperties = {
  ...cellBase,
  fontSize: '11px',
  fontWeight: 600,
  color: 'rgba(12,23,24,0.45)',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  background: 'rgba(12,23,24,0.02)',
  borderBottom: '1px solid rgba(12,23,24,0.08)',
}

export function DeclarationTable({ declarations, showActions = false, onDelete, style }: DeclarationTableProps) {
  const router = useRouter()

  return (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid rgba(12,23,24,0.07)',
        overflow: 'hidden',
        boxShadow: '0 2px 12px rgba(12,23,24,0.04)',
        ...style,
      }}
    >
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ ...headerBase, textAlign: 'left' }}>Reference</th>
              <th style={{ ...headerBase, textAlign: 'left' }}>Type</th>
              <th style={{ ...headerBase, textAlign: 'left' }}>Status</th>
              <th style={{ ...headerBase, textAlign: 'left' }}>Date</th>
              <th style={{ ...headerBase, textAlign: 'center' }}>Compliance</th>
              {showActions && <th style={{ ...headerBase, textAlign: 'right' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {declarations.length === 0 && (
              <tr>
                <td
                  colSpan={showActions ? 6 : 5}
                  style={{
                    ...cellBase,
                    textAlign: 'center',
                    color: 'rgba(12,23,24,0.35)',
                    padding: '48px 16px',
                  }}
                >
                  No declarations found
                </td>
              </tr>
            )}
            {declarations.map((decl, i) => (
              <motion.tr
                key={decl.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => router.push(`/dashboard/declarations/${decl.id}`)}
                style={{ cursor: 'pointer' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(31,138,142,0.03)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent'
                }}
              >
                <td style={{ ...cellBase, fontWeight: 600, fontFamily: 'var(--font-mono), monospace', fontSize: '12px' }}>
                  {decl.reference}
                </td>
                <td style={cellBase}>{decl.type}</td>
                <td style={cellBase}>
                  <StatusBadge status={decl.status} />
                </td>
                <td style={{ ...cellBase, color: 'rgba(12,23,24,0.55)' }}>
                  {new Date(decl.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </td>
                <td style={{ ...cellBase, textAlign: 'center' }}>
                  {decl.complianceScore !== null ? (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono), monospace',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: decl.complianceScore >= 80 ? '#16A34A' : decl.complianceScore >= 50 ? '#B8923A' : '#DC2626',
                      }}
                    >
                      {decl.complianceScore}%
                    </span>
                  ) : (
                    <span style={{ color: 'rgba(12,23,24,0.25)', fontSize: '12px' }}>--</span>
                  )}
                </td>
                {showActions && (
                  <td style={{ ...cellBase, textAlign: 'right' }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        router.push(`/dashboard/declarations/${decl.id}`)
                      }}
                      style={{
                        fontFamily: 'var(--font-sans), sans-serif',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#1F8A8E',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '4px 8px',
                      }}
                    >
                      View
                    </button>
                    {onDelete && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onDelete(decl.id)
                        }}
                        style={{
                          fontFamily: 'var(--font-sans), sans-serif',
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#DC2626',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px 8px',
                          marginLeft: '4px',
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
