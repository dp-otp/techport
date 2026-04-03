'use client'

import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import type { ReactNode, HTMLAttributes, CSSProperties } from 'react'

type GlassVariant = 'default' | 'teal' | 'gold' | 'frost' | 'white' | 'teal-light' | 'gold-light' | 'card' | 'card-teal' | 'card-gold'

// All glass styles are inline — no CSS class dependency (Turbopack cache-proof)
const variantStyle: Record<GlassVariant, CSSProperties> = {
  white: {
    background: [
      'radial-gradient(ellipse 80% 55% at 8% 0%, rgba(255,255,255,0.96) 0%, rgba(220,235,255,0.50) 35%, transparent 60%)',
      'rgba(255,255,255,0.68)',
    ].join(', '),
    backdropFilter: 'blur(20px) saturate(140%) brightness(1.03)',
    WebkitBackdropFilter: 'blur(20px) saturate(140%) brightness(1.03)',
    borderRadius: '16px',
    borderTop: '1.5px solid rgba(255,255,255,0.95)',
    borderLeft: '1px solid rgba(255,255,255,0.70)',
    borderRight: '1px solid rgba(180,205,230,0.22)',
    borderBottom: '1px solid rgba(160,185,220,0.14)',
    boxShadow: '0 4px 24px rgba(12,23,24,0.08), 0 1px 6px rgba(12,23,24,0.05), inset 0 1.5px 0 rgba(255,255,255,0.95)',
  },
  default: {
    background: 'rgba(18,32,34,0.72)',
    backdropFilter: 'blur(24px) saturate(130%)',
    WebkitBackdropFilter: 'blur(24px) saturate(130%)',
    borderRadius: '16px',
    border: '1px solid rgba(236,240,242,0.10)',
    boxShadow: '0 8px 40px rgba(0,0,0,0.20)',
  },
  teal: {
    background: 'rgba(14,38,40,0.68)',
    backdropFilter: 'blur(24px) saturate(130%)',
    WebkitBackdropFilter: 'blur(24px) saturate(130%)',
    borderRadius: '16px',
    border: '1px solid rgba(58,172,176,0.20)',
    boxShadow: '0 8px 40px rgba(0,0,0,0.24)',
  },
  gold: {
    background: 'rgba(20,16,10,0.70)',
    backdropFilter: 'blur(24px) saturate(130%)',
    WebkitBackdropFilter: 'blur(24px) saturate(130%)',
    borderRadius: '16px',
    border: '1px solid rgba(201,169,110,0.22)',
    boxShadow: '0 8px 40px rgba(0,0,0,0.28), 0 2px 8px rgba(0,0,0,0.16)',
  },
  frost: {
    background: 'rgba(28,44,46,0.60)',
    backdropFilter: 'blur(24px) saturate(120%)',
    WebkitBackdropFilter: 'blur(24px) saturate(120%)',
    borderRadius: '16px',
    border: '1px solid rgba(196,205,208,0.14)',
    boxShadow: '0 6px 32px rgba(0,0,0,0.18)',
  },
  'teal-light': {
    background: 'rgba(31,138,142,0.07)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderRadius: '16px',
    border: '1px solid rgba(31,138,142,0.28)',
    boxShadow: '0 2px 12px rgba(31,138,142,0.10)',
  },
  'gold-light': {
    background: 'rgba(184,146,58,0.07)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderRadius: '16px',
    border: '1px solid rgba(184,146,58,0.26)',
    boxShadow: '0 2px 12px rgba(184,146,58,0.10)',
  },
  card: {
    background: 'rgba(18,32,34,0.72)',
    backdropFilter: 'blur(28px) saturate(140%)',
    WebkitBackdropFilter: 'blur(28px) saturate(140%)',
    borderRadius: '20px',
    border: '1px solid rgba(236,240,242,0.10)',
    boxShadow: '0 12px 48px rgba(0,0,0,0.24), 0 4px 16px rgba(0,0,0,0.12)',
  },
  'card-teal': {
    background: 'rgba(14,38,40,0.68)',
    backdropFilter: 'blur(28px) saturate(140%)',
    WebkitBackdropFilter: 'blur(28px) saturate(140%)',
    borderRadius: '20px',
    border: '1px solid rgba(58,172,176,0.20)',
    boxShadow: '0 12px 48px rgba(0,0,0,0.22), 0 4px 16px rgba(0,0,0,0.10)',
  },
  'card-gold': {
    background: 'rgba(20,16,10,0.70)',
    backdropFilter: 'blur(28px) saturate(140%)',
    WebkitBackdropFilter: 'blur(28px) saturate(140%)',
    borderRadius: '20px',
    border: '1px solid rgba(201,169,110,0.22)',
    boxShadow: '0 12px 48px rgba(0,0,0,0.26), 0 4px 16px rgba(0,0,0,0.14)',
  },
}

// Dark variants need light text — applied via inline CSS variables (cascade to children)
const darkVariants = new Set<GlassVariant>(['default', 'teal', 'gold', 'frost', 'white', 'teal-light', 'gold-light', 'card', 'card-teal', 'card-gold'])

const DARK_VARS: CSSProperties = {
  color: '#ECF0F2',
} as CSSProperties

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: GlassVariant
  hover?: boolean
  glow?: boolean
  children: ReactNode
  className?: string
}

export function GlassCard({
  variant = 'default',
  hover = false,
  glow = false,
  children,
  className,
  style: styleProp,
  ...rest
}: GlassCardProps) {
  const isDark = darkVariants.has(variant)
  const glowStyle: CSSProperties = glow ? { boxShadow: '0 0 8px rgba(0,200,174,0.40), 0 0 20px rgba(0,200,174,0.18)' } : {}

  const composedStyle: CSSProperties = {
    ...variantStyle[variant],
    ...(isDark && variant !== 'white' ? DARK_VARS : {}),
    ...glowStyle,
    ...styleProp,
  }

  if (hover) {
    return (
      <motion.div
        className={className}
        style={composedStyle}
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        {...(rest as React.ComponentPropsWithoutRef<typeof motion.div>)}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={className} style={composedStyle} {...rest}>
      {children}
    </div>
  )
}
