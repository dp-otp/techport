import type { ReactNode, CSSProperties } from 'react'

type BadgeVariant = 'neon' | 'gold' | 'teal' | 'platinum' | 'live' | 'red'

const variantInline: Record<BadgeVariant, CSSProperties> = {
  neon:     { background: 'rgba(0,200,174,0.10)', border: '1px solid rgba(0,200,174,0.28)', color: '#00C8AE' },
  gold:     { background: 'rgba(196,154,46,0.10)', border: '1px solid rgba(196,154,46,0.28)', color: '#C49A2E' },
  teal:     { background: 'rgba(0,200,174,0.10)', border: '1px solid rgba(0,200,174,0.24)', color: '#00C8AE' },
  platinum: { background: 'rgba(196,205,208,0.10)', border: '1px solid rgba(196,205,208,0.18)', color: 'rgba(236,240,242,0.55)' },
  live:     { background: 'rgba(0,200,174,0.10)', border: '1px solid rgba(0,200,174,0.28)', color: '#00C8AE' },
  red:      { background: 'rgba(224,82,82,0.10)', border: '1px solid rgba(224,82,82,0.28)', color: '#E05252' },
}

const BASE: CSSProperties = {
  display:       'inline-flex',
  alignItems:    'center',
  gap:           '6px',
  borderRadius:  '9999px',
  padding:       '4px 12px',
  fontSize:      '11px',
  fontFamily:    'var(--font-sans), sans-serif',
  fontWeight:    500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  lineHeight:    1,
}

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  style?: CSSProperties
}

export function Badge({ variant = 'teal', children, style }: BadgeProps) {
  if (variant === 'live') {
    return (
      <span style={{ ...BASE, ...variantInline[variant], ...style }}>
        <span
          aria-hidden="true"
          style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: '#00C8AE',
            boxShadow: '0 0 6px rgba(0,200,174,0.7)',
            display: 'inline-block', flexShrink: 0,
          }}
        />
        LIVE
      </span>
    )
  }

  return (
    <span style={{ ...BASE, ...variantInline[variant], ...style }}>
      {children}
    </span>
  )
}
