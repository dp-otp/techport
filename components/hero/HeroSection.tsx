'use client'

import { motion } from 'framer-motion'

const SPRING = { type: 'spring', stiffness: 50, damping: 20 } as const
const SMOOTH = { type: 'spring', stiffness: 50, damping: 28 } as const

/* ═══ Transparent liquid glassmorphism ═══ */
const GLASS = {
  background: 'linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.10) 100%)',
  backdropFilter: 'blur(24px) saturate(180%)',
  WebkitBackdropFilter: 'blur(24px) saturate(180%)',
  border: '1px solid rgba(255,255,255,0.25)',
  boxShadow:
    '0 8px 32px rgba(0,0,0,0.08), ' +
    '0 1px 0 rgba(255,255,255,0.40) inset',
} as const

export function HeroSection() {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 'clamp(100px,12vh,160px) clamp(32px, 6vw, 88px) clamp(48px,6vh,80px)',
        overflow: 'visible',
        background: '#E0E8EF',
      }}
    >
      {/* Background photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src="/images/hero-bg.png" alt="" aria-hidden="true"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', pointerEvents: 'none' }}
      />

      {/* Glassmorphism overlay */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(160deg, rgba(200,210,225,0.65) 0%, rgba(210,218,228,0.52) 30%, rgba(195,208,222,0.48) 60%, rgba(185,200,218,0.55) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Trust strip — top */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SMOOTH, delay: 0.6 }}
        style={{
          position: 'absolute', top: '88px', left: 'clamp(32px,6vw,88px)',
          display: 'flex', alignItems: 'center', gap: 0, zIndex: 20,
        }}
      >
        {[
          { icon: 'check', label: 'HMRC', sub: 'Recognised' },
          { icon: 'check', label: 'CDS 2.0', sub: 'Compliant' },
          { icon: 'none', label: 'Platform features available', sub: '' },
        ].map((item, i) => (
          <motion.span
            key={item.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...SMOOTH, delay: 0.7 + i * 0.08 }}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            {i > 0 && <span style={{ display: 'inline-block', width: '1px', height: '28px', background: 'rgba(255,255,255,0.25)', margin: '0 20px' }} />}
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {item.icon === 'check' && (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                  <circle cx="8" cy="8" r="7" stroke="rgba(255,255,255,0.40)" strokeWidth="1" />
                  <path d="M5 8l2 2 4-4" stroke="rgba(255,255,255,0.70)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <span style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                <span style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.85)', lineHeight: 1.1 }}>{item.label}</span>
                {item.sub && <span style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', fontWeight: 400, color: 'rgba(255,255,255,0.40)', lineHeight: 1 }}>{item.sub}</span>}
              </span>
            </span>
          </motion.span>
        ))}
      </motion.div>

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1500px', width: '100%' }}>

        {/* Widget cluster — top-right corner */}
        <motion.div
          style={{
            position: 'absolute', top: '-220px', right: '-60px',
            display: 'flex', gap: '8px', alignItems: 'flex-start', zIndex: 15,
            transform: 'scale(0.65)', transformOrigin: 'top right',
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.45 }}
        >
          {/* Declaration preview — tall card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.50 }}
            style={{ ...GLASS, borderRadius: '18px', padding: '18px 22px', width: '200px' }}
          >
            <div style={{ display: 'flex', gap: '5px', marginBottom: '12px' }}>
              {['CDS', 'HMRC'].map(tag => (
                <span key={tag} style={{
                  padding: '3px 10px', borderRadius: '9999px',
                  background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.18)',
                  fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', fontWeight: 600, color: 'rgba(15,30,46,0.50)', letterSpacing: '0.04em',
                }}>{tag}</span>
              ))}
            </div>
            <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '14px', fontWeight: 800, color: 'rgba(15,30,46,0.70)', margin: '0 0 10px', letterSpacing: '-0.02em' }}>Import Declaration</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '10px', color: 'rgba(15,30,46,0.28)' }}>Commodity</span>
              <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '10px', fontWeight: 600, color: 'rgba(15,30,46,0.55)' }}>8471 30 0000</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'rgba(30,122,143,0.60)', boxShadow: '0 0 6px rgba(30,122,143,0.30)' }} />
              <span style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '10px', fontWeight: 600, color: 'rgba(30,122,143,0.60)' }}>Validated 58s</span>
            </div>
          </motion.div>

          {/* Stat column — two stacked squares */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.55 }}
              style={{ ...GLASS, borderRadius: '16px', padding: '16px 20px', textAlign: 'center', width: '100px' }}
            >
              <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '26px', fontWeight: 800, color: 'rgba(15,30,46,0.55)', margin: 0, lineHeight: 1, letterSpacing: '-0.03em' }}>60s</p>
              <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '7px', fontWeight: 600, color: 'rgba(15,30,46,0.22)', margin: '5px 0 0', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Clearance</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.60 }}
              style={{ ...GLASS, borderRadius: '16px', padding: '16px 20px', textAlign: 'center', width: '100px' }}
            >
              <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '26px', fontWeight: 800, color: 'rgba(15,30,46,0.55)', margin: 0, lineHeight: 1, letterSpacing: '-0.03em' }}>99.8%</p>
              <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '7px', fontWeight: 600, color: 'rgba(15,30,46,0.22)', margin: '5px 0 0', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Accuracy</p>
            </motion.div>
          </div>

          {/* Right column — badge + download pill stacked */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end' }}>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...SPRING, delay: 0.58 }}
              style={{ ...GLASS, borderRadius: '9999px', padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(212,165,90,0.60)', boxShadow: '0 0 8px rgba(212,165,90,0.30)', flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '11px', fontWeight: 600, color: 'rgba(15,30,46,0.50)', whiteSpace: 'nowrap' }}>HMRC Recognised</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...SPRING, delay: 0.63 }}
              style={{ ...GLASS, borderRadius: '12px', padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <path d="M8 2v8M4 8l4 4 4-4" stroke="rgba(30,122,143,0.45)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12v2h12v-2" stroke="rgba(30,122,143,0.45)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '10px', color: 'rgba(15,30,46,0.30)' }}>declaration.xml · 2.4 kb</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...SPRING, delay: 0.68 }}
              style={{ ...GLASS, borderRadius: '9999px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'rgba(0,200,174,0.50)', boxShadow: '0 0 6px rgba(0,200,174,0.30)', flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '10px', fontWeight: 600, color: 'rgba(15,30,46,0.40)' }}>CDS Compliant</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Title + CTA */}
        <div>
          <motion.h1 style={{ margin: '0 0 24px' }}>
            <motion.span
              initial={{ opacity: 0, y: 60, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ ...SPRING, delay: 0.15 }}
              style={{ display: 'block', fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 'clamp(48px, 8vw, 120px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 0.92, color: '#0F1E2E', textTransform: 'uppercase', transformOrigin: 'left bottom' }}
            >
              Customs
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 60, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ ...SPRING, delay: 0.25 }}
              style={{ display: 'block', fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 'clamp(48px, 8vw, 120px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 0.92, color: '#0F1E2E', textTransform: 'uppercase', transformOrigin: 'left bottom' }}
            >
              declarations
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 60, scale: 0.82 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...SPRING, delay: 0.38 }}
              style={{ display: 'inline-block', fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 'clamp(48px, 8vw, 120px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 0.92, color: '#fff', textTransform: 'uppercase', background: '#D4A55A', padding: '4px 16px 8px', marginTop: '4px', borderRadius: '6px', transformOrigin: 'left bottom' }}
            >
              automated
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SMOOTH, delay: 0.55 }}
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '12px', color: 'rgba(15,30,46,0.40)', letterSpacing: '0.06em', marginBottom: '32px' }}
          >
            / UK trade compliance, instantly /
          </motion.p>

          <motion.a
            href="/Login"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SMOOTH, delay: 0.65 }}
            whileHover={{ y: -3, boxShadow: '0 14px 40px rgba(15,30,46,0.22)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '9px',
              height: '48px', padding: '0 28px', borderRadius: '9999px',
              background: '#0F1E2E', color: '#ECF0F2',
              fontFamily: 'var(--font-rounded), sans-serif', fontSize: '13px', fontWeight: 600,
              textDecoration: 'none', boxShadow: '0 4px 16px rgba(15,30,46,0.18)',
            }}
          >
            Get started
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 10L10 2M10 2H4M10 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
        </div>

      </div>
    </section>
  )
}
