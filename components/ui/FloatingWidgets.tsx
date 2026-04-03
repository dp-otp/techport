'use client'

import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'

/* ═══ Premium Glass Tiers — matching ChatWidget panel quality ═══ */

const GLASS_SILVER: CSSProperties = {
  background: 'linear-gradient(160deg, rgba(195,208,222,0.58) 0%, rgba(185,200,218,0.48) 30%, rgba(175,195,212,0.42) 60%, rgba(180,200,215,0.50) 100%)',
  backdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
  WebkitBackdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
  border: '1px solid rgba(255,255,255,0.50)',
  boxShadow:
    '0 16px 48px rgba(112,150,182,0.22), ' +
    '-4px -4px 20px rgba(255,255,255,0.55), ' +
    '0 1.5px 0 rgba(255,255,255,0.85) inset, ' +
    '0 -1px 4px rgba(140,165,185,0.10) inset',
  borderRadius: '18px',
}

const GLASS_OBSIDIAN: CSSProperties = {
  background: 'linear-gradient(160deg, rgba(12,28,32,0.72) 0%, rgba(10,22,26,0.68) 40%, rgba(14,30,34,0.65) 100%)',
  backdropFilter: 'blur(40px) saturate(180%)',
  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
  border: '1px solid rgba(236,240,242,0.08)',
  boxShadow:
    '0 16px 48px rgba(0,0,0,0.30), ' +
    '0 1px 0 rgba(255,255,255,0.04) inset, ' +
    '0 -1px 4px rgba(0,0,0,0.15) inset',
  borderRadius: '18px',
}

const GLASS_WARM: CSSProperties = {
  background: 'linear-gradient(160deg, rgba(240,230,215,0.50) 0%, rgba(235,225,210,0.42) 40%, rgba(230,220,205,0.45) 100%)',
  backdropFilter: 'blur(40px) saturate(180%) brightness(1.04)',
  WebkitBackdropFilter: 'blur(40px) saturate(180%) brightness(1.04)',
  border: '1px solid rgba(255,255,255,0.50)',
  boxShadow:
    '0 12px 40px rgba(180,150,100,0.14), ' +
    '-3px -3px 14px rgba(255,255,255,0.55), ' +
    '0 1px 0 rgba(255,255,255,0.75) inset',
  borderRadius: '18px',
}

/* ═══ Gentle bob — organic, dreamlike float ═══ */

const BOB = (dur: number, delay: number, amp = 5) => ({
  animate: { y: [0, -amp, 0] },
  transition: { duration: dur, repeat: Infinity, ease: 'easeInOut' as const, delay },
})

/* ═══════════════════════════════════════════════════════════════════
   SILVER GLASS WIDGETS — for light (#E0E8EF) sections
   Hero, FeatureGrid, GlobeSection, Audit sections
   ═══════════════════════════════════════════════════════════════════ */

/** Live API status indicator with pulsing petrol dot */
export function WidgetStatusPill({ style }: { style?: CSSProperties }) {
  return (
    <motion.div {...BOB(7, 0)} style={{ ...GLASS_SILVER, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '12px', position: 'absolute', zIndex: 15, ...style }}>
      {/* Pulsing dot */}
      <span style={{ position: 'relative', width: '8px', height: '8px', flexShrink: 0 }}>
        <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#1E7A8F', boxShadow: '0 0 10px rgba(30,122,143,0.50)' }} />
        <span style={{ position: 'absolute', inset: '-3px', borderRadius: '50%', border: '1px solid rgba(30,122,143,0.20)', animation: '_widget_pulse 2s ease-out infinite' }} />
      </span>
      <div>
        <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '12px', fontWeight: 700, color: '#0F1E2E', margin: 0, lineHeight: 1, letterSpacing: '-0.01em' }}>CDS API</p>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', fontWeight: 500, color: 'rgba(30,122,143,0.60)', margin: '2px 0 0', lineHeight: 1, letterSpacing: '0.06em', textTransform: 'uppercase' }}>connected · live</p>
      </div>
      <style>{`@keyframes _widget_pulse { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(2.2); opacity: 0; } }`}</style>
    </motion.div>
  )
}

/** Mini dashboard stat card with sparkline and trend */
export function WidgetMiniStat({ style }: { style?: CSSProperties }) {
  return (
    <motion.div {...BOB(8, 0.6)} style={{ ...GLASS_SILVER, padding: '16px 20px', position: 'absolute', zIndex: 15, width: '160px', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', fontWeight: 600, color: 'rgba(15,30,46,0.35)', margin: 0, letterSpacing: '0.10em', textTransform: 'uppercase' }}>Declarations</p>
        <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '9px', color: '#1E7A8F', fontWeight: 500 }}>+12%</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', marginBottom: '14px' }}>
        <span style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '32px', fontWeight: 800, color: '#0F1E2E', lineHeight: 0.85, letterSpacing: '-0.04em' }}>47</span>
        <span style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '10px', fontWeight: 500, color: '#D4A55A', paddingBottom: '4px' }}>today</span>
      </div>
      {/* Premium sparkline */}
      <svg width="120" height="24" viewBox="0 0 120 24" fill="none" style={{ display: 'block', width: '100%' }}>
        <defs>
          <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E7A8F" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1E7A8F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="0,20 15,18 30,14 45,16 60,9 75,11 90,5 105,7 120,3 120,24 0,24" fill="url(#sparkGrad)" />
        <polyline points="0,20 15,18 30,14 45,16 60,9 75,11 90,5 105,7 120,3" stroke="#1E7A8F" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="120" cy="3" r="2.5" fill="#1E7A8F" />
      </svg>
    </motion.div>
  )
}

/** EORI verification badge with success state */
export function WidgetEORIBadge({ style }: { style?: CSSProperties }) {
  return (
    <motion.div {...BOB(6.5, 1.4)} style={{ ...GLASS_SILVER, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '14px', position: 'absolute', zIndex: 15, ...style }}>
      {/* Verification icon — teal circle with check */}
      <div style={{
        width: '32px', height: '32px', borderRadius: '10px',
        background: 'rgba(30,122,143,0.10)',
        border: '1px solid rgba(30,122,143,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 2px 8px rgba(30,122,143,0.08)',
      }}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path d="M3 8l4 4 6-7" stroke="#1E7A8F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '10px', fontWeight: 600, color: '#0F1E2E', margin: 0, lineHeight: 1.2, letterSpacing: '0.02em' }}>GB205672812000</p>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', color: '#1E7A8F', margin: '3px 0 0', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>EORI Verified</p>
      </div>
    </motion.div>
  )
}

/** CDS XML code preview — mini editor card */
export function WidgetXMLPreview({ style }: { style?: CSSProperties }) {
  return (
    <motion.div {...BOB(7.5, 0.3)} style={{ ...GLASS_SILVER, padding: '16px 18px', position: 'absolute', zIndex: 15, width: '190px', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', fontWeight: 600, color: 'rgba(15,30,46,0.35)', margin: 0, letterSpacing: '0.10em', textTransform: 'uppercase' }}>CDS Output</p>
        <div style={{ display: 'flex', gap: '4px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(212,165,90,0.50)' }} />
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(30,122,143,0.50)' }} />
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(15,30,46,0.12)' }} />
        </div>
      </div>
      <div style={{
        padding: '10px 12px', borderRadius: '12px',
        background: 'rgba(255,255,255,0.35)',
        border: '1px solid rgba(255,255,255,0.45)',
        boxShadow: '0 1px 0 rgba(255,255,255,0.60) inset',
        fontFamily: 'var(--font-mono), monospace', fontSize: '9.5px', color: 'rgba(15,30,46,0.50)', lineHeight: 1.8,
      }}>
        {'<Declaration>'}<br />
        {'  <FunctionCode>'}<span style={{ color: '#D4A55A', fontWeight: 600 }}>9</span>{'</>'}<br />
        {'  <TypeCode>'}<span style={{ color: '#1E7A8F', fontWeight: 600 }}>IMZ</span>{'</>'}<br />
        {'  <GoodsShipment>'}<span style={{ color: 'rgba(15,30,46,0.25)' }}>…</span>{'</>'}<br />
        {'</Declaration>'}
      </div>
    </motion.div>
  )
}

/** Recent clearance confirmation — inline widget */
export function WidgetRecentClearance({ style }: { style?: CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{ ...GLASS_SILVER, padding: '12px 18px', display: 'inline-flex', alignItems: 'center', gap: '14px', marginTop: '20px', ...style }}
    >
      <div style={{
        width: '28px', height: '28px', borderRadius: '50%',
        background: 'rgba(30,122,143,0.10)',
        border: '1px solid rgba(30,122,143,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
          <path d="M3 8l4 4 6-7" stroke="#1E7A8F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '13px', fontWeight: 700, color: '#0F1E2E', margin: 0, lineHeight: 1.2, letterSpacing: '-0.01em' }}>Cleared</p>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '10px', color: 'rgba(15,30,46,0.35)', margin: '2px 0 0' }}>58s · Entry #2,401</p>
      </div>
    </motion.div>
  )
}


/* ═══════════════════════════════════════════════════════════════════
   OBSIDIAN GLASS WIDGETS — for dark sections
   StatsSection, ProcessSection, Document Types
   ═══════════════════════════════════════════════════════════════════ */

/** Live feed indicator with amber pulse */
export function WidgetLiveFeed({ style }: { style?: CSSProperties }) {
  return (
    <motion.div {...BOB(9, 0, 3)} style={{ ...GLASS_OBSIDIAN, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '12px', position: 'absolute', zIndex: 15, ...style }}>
      <span style={{ position: 'relative', width: '8px', height: '8px', flexShrink: 0 }}>
        <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#D4A55A', boxShadow: '0 0 10px rgba(212,165,90,0.55)' }} />
        <span style={{ position: 'absolute', inset: '-3px', borderRadius: '50%', border: '1px solid rgba(212,165,90,0.20)', animation: '_widget_pulse_gold 2.5s ease-out infinite' }} />
      </span>
      <div>
        <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '11px', fontWeight: 700, color: 'rgba(236,240,242,0.80)', margin: 0, lineHeight: 1 }}>Live Feed</p>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', color: 'rgba(236,240,242,0.30)', margin: '2px 0 0', letterSpacing: '0.04em' }}>2.4k entries · streaming</p>
      </div>
      <style>{`@keyframes _widget_pulse_gold { 0% { transform: scale(1); opacity: 0.4; } 100% { transform: scale(2.4); opacity: 0; } }`}</style>
    </motion.div>
  )
}

/** Uptime donut ring with percentage */
export function WidgetUptime({ style }: { style?: CSSProperties }) {
  const circumference = 2 * Math.PI * 20
  return (
    <motion.div {...BOB(10, 0, 3)} style={{ ...GLASS_OBSIDIAN, padding: '18px 20px', position: 'absolute', zIndex: 15, width: '140px', textAlign: 'center', ...style }}>
      <svg width="52" height="52" viewBox="0 0 52 52" style={{ display: 'block', margin: '0 auto 10px' }}>
        <circle cx="26" cy="26" r="20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3.5" />
        <circle cx="26" cy="26" r="20" fill="none" stroke="#D4A55A" strokeWidth="3.5"
          strokeDasharray={`${circumference * 0.9999} ${circumference}`}
          strokeLinecap="round" transform="rotate(-90 26 26)"
          style={{ filter: 'drop-shadow(0 0 6px rgba(212,165,90,0.35))' }}
        />
        <text x="26" y="28" textAnchor="middle" style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '11px', fontWeight: 800, fill: '#ECF0F2', letterSpacing: '-0.02em' }}>99.99</text>
      </svg>
      <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', fontWeight: 600, color: 'rgba(236,240,242,0.25)', margin: 0, letterSpacing: '0.10em', textTransform: 'uppercase' }}>uptime</p>
    </motion.div>
  )
}

/** Mini accuracy bar chart with percentage */
export function WidgetAccuracyChart({ style }: { style?: CSSProperties }) {
  const bars = [52, 68, 80, 75, 88, 94, 99]
  return (
    <motion.div {...BOB(8, 0, 3)} style={{ ...GLASS_OBSIDIAN, padding: '16px 18px', position: 'absolute', zIndex: 15, width: '155px', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', fontWeight: 600, color: 'rgba(236,240,242,0.25)', margin: 0, letterSpacing: '0.10em', textTransform: 'uppercase' }}>Accuracy</p>
        <span style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '14px', fontWeight: 800, color: '#ECF0F2', letterSpacing: '-0.02em' }}>99.8%</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '5px', height: '36px' }}>
        {bars.map((h, i) => (
          <div key={i} style={{
            flex: 1,
            height: `${h * 0.36}px`,
            borderRadius: '3px',
            background: i >= 5
              ? 'linear-gradient(to top, #D4A55A, rgba(212,165,90,0.60))'
              : 'rgba(255,255,255,0.06)',
            boxShadow: i >= 5 ? '0 0 8px rgba(212,165,90,0.18)' : 'none',
          }} />
        ))}
      </div>
    </motion.div>
  )
}

/** Clearance timer with clock visualization */
export function WidgetClearanceTimer({ style }: { style?: CSSProperties }) {
  return (
    <motion.div {...BOB(7, 1.0, 3)} style={{ ...GLASS_OBSIDIAN, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '14px', position: 'absolute', zIndex: 15, ...style }}>
      <div style={{
        width: '32px', height: '32px', borderRadius: '50%',
        background: 'rgba(212,165,90,0.08)',
        border: '1px solid rgba(212,165,90,0.16)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6.5" stroke="rgba(236,240,242,0.20)" strokeWidth="1.2" />
          <path d="M8 4.5v4l2.5 1.5" stroke="#D4A55A" strokeWidth="1.3" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 3px rgba(212,165,90,0.40))' }} />
        </svg>
      </div>
      <div>
        <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 800, color: '#ECF0F2', margin: 0, lineHeight: 1, letterSpacing: '-0.02em' }}>58s</p>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', color: 'rgba(236,240,242,0.28)', margin: '3px 0 0', letterSpacing: '0.04em' }}>avg clearance</p>
      </div>
    </motion.div>
  )
}


/* ═══════════════════════════════════════════════════════════════════
   WARM GLASS WIDGETS — for CTA / gradient sections
   CTASection, pricing areas
   ═══════════════════════════════════════════════════════════════════ */

/** Free trial accent pill */
export function WidgetFreeTrial({ style }: { style?: CSSProperties }) {
  return (
    <motion.div {...BOB(9, 0)} style={{ ...GLASS_WARM, padding: '11px 18px', display: 'flex', alignItems: 'center', gap: '10px', position: 'absolute', zIndex: 15, ...style }}>
      <div style={{
        width: '24px', height: '24px', borderRadius: '8px',
        background: 'rgba(212,165,90,0.12)',
        border: '1px solid rgba(212,165,90,0.22)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <path d="M2 10L10 2M10 2H5M10 2v5" stroke="#D4A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '13px', fontWeight: 700, color: 'rgba(15,30,46,0.60)', margin: 0, lineHeight: 1 }}>10 free</p>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', color: 'rgba(15,30,46,0.30)', margin: '2px 0 0' }}>no card needed</p>
      </div>
    </motion.div>
  )
}

/** HMRC compliance shield badge */
export function WidgetComplianceBadge({ style }: { style?: CSSProperties }) {
  return (
    <motion.div {...BOB(10, 0)} style={{ ...GLASS_WARM, padding: '11px 16px', display: 'flex', alignItems: 'center', gap: '10px', position: 'absolute', zIndex: 15, ...style }}>
      <div style={{
        width: '28px', height: '28px', borderRadius: '8px',
        background: 'rgba(212,165,90,0.10)',
        border: '1px solid rgba(212,165,90,0.20)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#D4A55A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </div>
      <div>
        <p style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '11px', fontWeight: 700, color: 'rgba(15,30,46,0.55)', margin: 0, lineHeight: 1 }}>HMRC</p>
        <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '9px', color: 'rgba(15,30,46,0.30)', margin: '2px 0 0', letterSpacing: '0.04em' }}>Recognised</p>
      </div>
    </motion.div>
  )
}
