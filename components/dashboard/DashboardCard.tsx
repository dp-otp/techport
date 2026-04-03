'use client'

import { motion } from 'framer-motion'
import type { CSSProperties, ReactNode } from 'react'

interface DashboardCardProps {
  icon: ReactNode
  value: string | number
  label: string
  trend?: { value: string; positive: boolean }
  style?: CSSProperties
  delay?: number
}

export function DashboardCard({ icon, value, label, trend, style, delay = 0 }: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        background: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid rgba(12,23,24,0.07)',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        boxShadow: '0 2px 12px rgba(12,23,24,0.04), 0 1px 3px rgba(12,23,24,0.03)',
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'rgba(31,138,142,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1F8A8E',
            fontSize: '18px',
          }}
        >
          {icon}
        </div>
        {trend && (
          <span
            style={{
              fontSize: '12px',
              fontFamily: 'var(--font-sans), sans-serif',
              fontWeight: 600,
              color: trend.positive ? '#16A34A' : '#DC2626',
              background: trend.positive ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
              padding: '3px 8px',
              borderRadius: '6px',
            }}
          >
            {trend.positive ? '+' : ''}{trend.value}
          </span>
        )}
      </div>

      <div>
        <div
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: '32px',
            fontWeight: 700,
            color: '#0C1718',
            lineHeight: 1.1,
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '13px',
            fontWeight: 500,
            color: 'rgba(12,23,24,0.50)',
            marginTop: '4px',
          }}
        >
          {label}
        </div>
      </div>
    </motion.div>
  )
}
