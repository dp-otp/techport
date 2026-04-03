'use client'

import type { CSSProperties } from 'react'

type DeclarationStatus = 'draft' | 'validating' | 'validated' | 'submitted' | 'accepted' | 'rejected'

const statusStyles: Record<DeclarationStatus, { bg: string; border: string; color: string; dot: string }> = {
  draft:      { bg: 'rgba(12,23,24,0.06)',  border: 'rgba(12,23,24,0.12)', color: '#6B8A90',  dot: '#6B8A90'  },
  validating: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.24)', color: '#3B82F6', dot: '#3B82F6' },
  validated:  { bg: 'rgba(31,138,142,0.08)', border: 'rgba(31,138,142,0.24)', color: '#1F8A8E', dot: '#1F8A8E' },
  submitted:  { bg: 'rgba(184,146,58,0.08)', border: 'rgba(184,146,58,0.24)', color: '#B8923A', dot: '#B8923A' },
  accepted:   { bg: 'rgba(34,197,94,0.08)',  border: 'rgba(34,197,94,0.24)',  color: '#16A34A', dot: '#16A34A' },
  rejected:   { bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.24)',  color: '#DC2626', dot: '#DC2626' },
}

const labels: Record<DeclarationStatus, string> = {
  draft: 'Draft',
  validating: 'Validating',
  validated: 'Validated',
  submitted: 'Submitted',
  accepted: 'Accepted',
  rejected: 'Rejected',
}

interface StatusBadgeProps {
  status: DeclarationStatus
  style?: CSSProperties
}

export function StatusBadge({ status, style }: StatusBadgeProps) {
  const s = statusStyles[status] ?? statusStyles.draft

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 12px',
        borderRadius: '9999px',
        fontSize: '12px',
        fontFamily: 'var(--font-sans), sans-serif',
        fontWeight: 600,
        letterSpacing: '0.03em',
        lineHeight: 1,
        background: s.bg,
        border: `1px solid ${s.border}`,
        color: s.color,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: s.dot,
          flexShrink: 0,
        }}
      />
      {labels[status]}
    </span>
  )
}
