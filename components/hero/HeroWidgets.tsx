'use client'

import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'

const SPRING = { type: 'spring', stiffness: 80, damping: 18 } as const

const GLASS: CSSProperties = {
  background: [
    'radial-gradient(ellipse 80% 55% at 8% 0%, rgba(255,255,255,0.94) 0%, rgba(220,232,252,0.48) 34%, transparent 58%)',
    'radial-gradient(ellipse 55% 14% at 50% 0%, rgba(255,255,255,0.76) 0%, transparent 100%)',
    'rgba(210,224,248,0.28)',
  ].join(', '),
  backdropFilter: 'blur(24px) saturate(150%) brightness(1.05)',
  WebkitBackdropFilter: 'blur(24px) saturate(150%) brightness(1.05)',
  borderTop: '1.5px solid rgba(255,255,255,0.98)',
  borderLeft: '1px solid rgba(255,255,255,0.72)',
  borderRight: '1px solid rgba(180,202,232,0.28)',
  borderBottom: '1px solid rgba(160,185,220,0.18)',
  boxShadow: '0 4px 28px rgba(13,28,64,0.10), 0 1.5px 6px rgba(13,28,64,0.06), inset 0 1.5px 0 rgba(255,255,255,0.98)',
}

function FloatIn({ children, delay, floatY = 0 }: {
  children: React.ReactNode
  delay: number
  floatY?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...SPRING, delay }}
    >
      {floatY > 0 ? (
        <motion.div
          animate={{ y: [0, -floatY, 0] }}
          transition={{ duration: 4.8, ease: [0.45, 0, 0.55, 1] as const, repeat: Infinity, delay: delay + 0.4 }}
        >
          {children}
        </motion.div>
      ) : children}
    </motion.div>
  )
}

export function HeroWidgets() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '10px',
      width: '300px',
    }}>

      {/* Row 1 col 1 — 60s chip */}
      <FloatIn delay={1.05} floatY={4}>
        <div style={{ ...GLASS, borderRadius: '18px', padding: '14px 0 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', width: '100%' }}>
          <span style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: '22px', fontWeight: 800, color: '#0D1C40', letterSpacing: '-0.01em', lineHeight: 1 }}>60s</span>
          <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '9px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(13,28,64,0.38)', whiteSpace: 'nowrap' }}>avg. clearance</span>
        </div>
      </FloatIn>

      {/* Row 1 col 2 — 99.8% chip */}
      <FloatIn delay={1.16} floatY={5}>
        <div style={{ ...GLASS, borderRadius: '18px', padding: '14px 0 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', width: '100%' }}>
          <span style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: '22px', fontWeight: 800, color: '#0D1C40', letterSpacing: '-0.01em', lineHeight: 1 }}>99.8%</span>
          <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '9px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(13,28,64,0.38)', whiteSpace: 'nowrap' }}>accuracy</span>
        </div>
      </FloatIn>

      {/* Row 2 — declaration card spanning both columns */}
      <div style={{ gridColumn: '1 / -1' }}>
        <FloatIn delay={1.24}>
          <div style={{ ...GLASS, borderRadius: '22px', padding: '20px 22px 18px', width: '100%' }}>
            {/* Tags */}
            <div style={{ display: 'flex', gap: '5px', marginBottom: '14px' }}>
              {(['CDS', 'HMRC', 'EORI'] as const).map(t => (
                <span key={t} style={{ display: 'inline-flex', alignItems: 'center', height: '22px', padding: '0 9px', borderRadius: '9999px', border: '1px solid rgba(13,28,64,0.09)', background: 'rgba(255,255,255,0.80)', fontFamily: 'var(--font-sans), sans-serif', fontSize: '9.5px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(13,28,64,0.52)' }}>{t}</span>
              ))}
            </div>
            <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '15px', fontWeight: 600, color: '#0D1C40', letterSpacing: '-0.01em', marginBottom: '2px' }}>Import Declaration</div>
            <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', color: 'rgba(13,28,64,0.36)', letterSpacing: '0.03em', marginBottom: '16px' }}>CDS · Entry summary</div>
            {/* Fields */}
            <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(13,28,64,0.06)', marginBottom: '16px' }}>
              {([['Commodity','8471 30 0000'],['Procedure','40 00'],['Value','£ 24,850.00']] as const).map(([l,v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(13,28,64,0.05)' }}>
                  <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', color: 'rgba(13,28,64,0.40)' }}>{l}</span>
                  <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '11px', color: '#0D1C40', fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
            {/* Status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00C8AE', boxShadow: '0 0 8px rgba(0,200,174,0.55), 0 0 22px rgba(0,200,174,0.22)', flexShrink: 0, display: 'inline-block' }} />
              <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12px', fontWeight: 500, color: '#00C8AE' }}>Validated in 58s</span>
            </div>
          </div>
        </FloatIn>
      </div>

      {/* Row 3 col 1 — HMRC pill */}
      <FloatIn delay={1.34} floatY={3}>
        <div style={{ ...GLASS, borderRadius: '9999px', padding: '9px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', width: '100%', fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', color: 'rgba(13,28,64,0.62)', whiteSpace: 'nowrap' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C49A2E', boxShadow: '0 0 8px rgba(196,154,46,0.55), 0 0 20px rgba(196,154,46,0.22)', flexShrink: 0, display: 'inline-block' }} />
          HMRC Recognised
        </div>
      </FloatIn>

      {/* Row 3 col 2 — XML pill */}
      <FloatIn delay={1.38} floatY={4}>
        <div style={{ ...GLASS, borderRadius: '9999px', padding: '9px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', width: '100%', fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', color: 'rgba(13,28,64,0.62)', whiteSpace: 'nowrap' }}>
          <svg width="12" height="12" viewBox="0 0 13 13" fill="none">
            <path d="M6.5 1v8M3 6l3.5 3.5L10 6M1.5 12h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          declaration.xml
        </div>
      </FloatIn>

    </div>
  )
}
