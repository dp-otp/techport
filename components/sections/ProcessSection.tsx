'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Upload, ScanLine, CheckCircle, Shield, Code2, Zap, ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }

const GLASS: CSSProperties = {
  background: 'linear-gradient(160deg, rgba(195,208,222,0.55) 0%, rgba(185,200,218,0.45) 30%, rgba(175,195,212,0.40) 60%, rgba(180,200,215,0.48) 100%)',
  backdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
  WebkitBackdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
  border: '1px solid rgba(255,255,255,0.50)',
  boxShadow: '8px 8px 28px rgba(112,150,182,0.18), -4px -4px 16px rgba(255,255,255,0.50), 0 1.5px 0 rgba(255,255,255,0.85) inset, 0 -1px 4px rgba(140,165,185,0.10) inset',
}

const steps = [
  { number: '01', icon: Upload,     iconColor: '#D4A55A', iconBg: 'rgba(212,165,90,0.12)',  iconBorder: 'rgba(212,165,90,0.28)',  title: 'Upload Documents',  description: 'Drag-and-drop your commercial invoices, packing lists, and transport documents. Any format, any origin.' },
  { number: '02', icon: ScanLine,   iconColor: '#00C8AE', iconBg: 'rgba(0,200,174,0.12)',   iconBorder: 'rgba(0,200,174,0.28)',   title: 'Automated Audit',   description: '60-second deterministic field extraction. EORI validated. CPC codes mapped. 47-point verification — no human review required.' },
  { number: '03', icon: CheckCircle,iconColor: '#00C8AE', iconBg: 'rgba(0,200,174,0.12)',   iconBorder: 'rgba(0,200,174,0.28)',   title: 'CDS Submission',    description: 'CDS-compliant XML generated and submitted directly to HMRC via the official API. Confirmation in seconds.' },
]

const capabilities = [
  { icon: Shield, label: 'EORI Validation', desc: 'Real-time HMRC registry check' },
  { icon: Code2, label: 'CDS XML', desc: 'WCO Data Model v3.6 compliant' },
  { icon: Zap, label: '47 Fields', desc: 'Deterministic extraction' },
]

function StepConnector() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} style={{ flexShrink: 0, alignSelf: 'center' }}>
      <svg width="64" height="2" viewBox="0 0 64 2" fill="none" aria-hidden="true">
        <motion.path d="M 0 1 L 64 1" stroke="#D4A55A" strokeWidth="1.4" strokeDasharray="5 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.35 }}
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export function ProcessSection() {
  return (
    <>
      {/* ═══ Main Process Section — Dark ═══ */}
      <section style={{
        position: 'relative', padding: '160px 0 120px', overflow: 'hidden',
      }} aria-labelledby="process-heading">

        <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 72px)' }}>
          <div style={{ maxWidth: '680px', margin: '0 auto 72px', textAlign: 'center' }}>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(236,240,242,0.35)', marginBottom: '16px' }}>
              The Process
            </motion.p>
            <motion.h2 id="process-heading" style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: 'clamp(36px,4vw,62px)', fontWeight: 800, letterSpacing: '-0.032em', lineHeight: 0.94, marginBottom: '16px' }}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...SPRING, delay: 0.08 }}>
              <span style={{ display: 'block', color: 'transparent', WebkitTextStroke: '1.5px rgba(236,240,242,0.55)' }}>From document</span>
              <span style={{ display: 'block', color: '#ECF0F2' }}>to HMRC in 60 seconds.</span>
            </motion.h2>
            <motion.p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '17px', color: 'rgba(236,240,242,0.52)', lineHeight: 1.78 }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...SPRING, delay: 0.13 }}>
              Three deterministic steps. No ambiguity.
            </motion.p>
          </div>

          {/* 3 step cards */}
          <div style={{ display: 'flex', alignItems: 'stretch', maxWidth: '1000px', margin: '0 auto' }}>
            {steps.map((step, i) => (
              <div key={step.number} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <motion.div
                  style={{ flex: 1, borderRadius: '20px', padding: '44px 36px', transformPerspective: 900, ...GLASS }}
                  initial={{ opacity: 0, y: 44, scale: 0.97, rotateX: -14 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  whileHover={{ y: -6, boxShadow: '16px 28px 64px rgba(0,0,0,0.55), -4px -4px 24px rgba(255,255,255,0.12), inset 0 1.5px 0 rgba(255,255,255,1)' }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ ...SPRING, delay: i * 0.12 }}
                >
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,200,174,0.10)', border: '1px solid rgba(0,200,174,0.24)' }}>
                    <span style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: '16px', fontWeight: 800, letterSpacing: '-0.02em', color: '#00C8AE' }}>{step.number}</span>
                  </div>
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: step.iconBg, border: `1px solid ${step.iconBorder}` }}>
                    <step.icon size={18} style={{ color: step.iconColor }} aria-hidden="true" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1, color: '#0F1E2E', marginBottom: '12px' }}>{step.title}</h3>
                  <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '14.5px', color: '#3D5470', lineHeight: 1.72 }}>{step.description}</p>
                </motion.div>
                {i < steps.length - 1 && <StepConnector />}
              </div>
            ))}
          </div>

          {/* ═══ Extended: Capabilities strip ═══ */}
          <div style={{
            marginTop: '80px',
            paddingTop: '48px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
          }}>
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: 0.1 + i * 0.08 }}
                style={{
                  padding: '28px 24px',
                  background: 'rgba(255,255,255,0.02)',
                  borderRight: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: 'rgba(196,154,46,0.06)',
                  border: '1px solid rgba(196,154,46,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <cap.icon size={18} style={{ color: '#C49A2E' }} />
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 14, fontWeight: 600, color: '#F0EDE8', margin: '0 0 2px' }}>{cap.label}</p>
                  <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 10, color: 'rgba(240,237,232,0.35)', letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>{cap.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ═══ Extended: Dark neumorphism CTA bar ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.2 }}
            style={{
              marginTop: '48px',
              borderRadius: 20,
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(196,154,46,0.06) 0%, rgba(10,14,18,0.95) 100%)',
              border: '1px solid rgba(196,154,46,0.08)',
            }}
          >
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr auto',
              gap: 0,
            }}>
              <div style={{ padding: '28px 32px' }}>
                <p style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: 14,
                  color: 'rgba(240,237,232,0.50)',
                  lineHeight: 1.65,
                  margin: 0,
                }}>
                  Upload any trade document. Get CDS-compliant XML back in 60 seconds. No manual steps.
                </p>
              </div>
              <div style={{
                padding: '28px 32px',
                borderLeft: '1px solid rgba(255,255,255,0.04)',
                display: 'flex',
                alignItems: 'center',
              }}>
                <p style={{
                  fontFamily: 'var(--font-serif), serif',
                  fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  color: '#F0EDE8',
                  lineHeight: 1.4,
                  margin: 0,
                }}>
                  Precision at every step.
                </p>
              </div>
              <a href="/Login" style={{
                width: 120,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '28px 24px',
                background: 'rgba(196,154,46,0.10)',
                borderLeft: '1px solid rgba(255,255,255,0.04)',
                textDecoration: 'none',
              }}>
                <span style={{ fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 24, fontWeight: 700, color: '#C49A2E', lineHeight: 1 }}>60s</span>
                <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 9, letterSpacing: '0.12em', color: 'rgba(240,237,232,0.40)', marginBottom: 12, marginTop: 4 }}>AVG</span>
                <span style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'linear-gradient(145deg, rgba(196,154,46,0.15) 0%, rgba(10,10,8,0.95) 100%)',
                  border: '1px solid rgba(196,154,46,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <ArrowUpRight size={14} style={{ color: '#C49A2E' }} />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
