'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import {
  CheckCircle2,
  Globe,
  Scale,
  BarChart3,
  Shield,
  Lock,
  Cloud,
  FileCheck,
  ArrowUpRight,
} from 'lucide-react'

const SPRING = { type: 'spring', stiffness: 50, damping: 20 } as const

const CHECKLIST_ITEMS = [
  'EORI number validation against HMRC registry',
  'Commodity code verification (8-10 digit)',
  'Customs procedure code assignment',
  'Additional procedure code validation',
  'Preference code and duty relief checks',
  'Valuation method compliance',
  'Exchange rate calculation (HMRC monthly rates)',
  'Document code completeness check',
  'Previous document reference validation',
  'Country of origin verification',
  'Transport mode and route validation',
  'Package and item count reconciliation',
  'Supplementary declaration linkage',
  'Duty and VAT calculation verification',
  'CDS schema validation (v3.6)',
]

const REG_CARDS = [
  {
    icon: Globe,
    title: 'BTOM',
    desc: 'Border Target Operating Model compliance. Full alignment with UK border controls framework.',
  },
  {
    icon: Scale,
    title: 'CBAM',
    desc: 'Carbon Border Adjustment Mechanism readiness. Emissions reporting integrated into declaration flow.',
  },
  {
    icon: BarChart3,
    title: 'CPC Series',
    desc: 'All customs procedure code series supported. 10, 11, 40, 42, 51, 53, 61, 71 — every combination.',
  },
  {
    icon: Shield,
    title: 'UK Global Tariff',
    desc: 'Complete UK Global Tariff schedule integration. Duty rates, preferences, and reliefs calculated automatically.',
  },
]

const AUDIT_ITEMS = [
  {
    icon: Shield,
    iconColor: '#1F8A8E',
    title: 'Immutable Audit',
    desc: 'All actions, changes, and access events logged permanently for 7 years.',
  },
  {
    icon: Lock,
    iconColor: '#1F8A8E',
    title: 'Encrypted at Rest',
    desc: 'AES-256 encryption for all stored data. TLS 1.3 for transit.',
  },
  {
    icon: Cloud,
    iconColor: '#1F8A8E',
    title: 'UK-Hosted',
    desc: 'All data stored on UK sovereign infrastructure. No cross-border transfers.',
  },
  {
    icon: FileCheck,
    iconColor: '#1F8A8E',
    title: 'GDPR Compliant',
    desc: 'Full data processing compliance. Right to erasure. Data minimisation.',
  },
]

const HERO_STATS = [
  { value: '15', label: 'Compliance Checks' },
  { value: '99.8%', label: 'Accuracy Rate' },
  { value: '7-year', label: 'Audit Retention' },
  { value: '100%', label: 'CDS Coverage' },
]

export default function CompliancePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 80])

  return (
    <main style={{ minHeight: '100vh' }}>

      {/* ═══════════════ Section 1: Hero — Light, IMG_4212 full-bleed ═══════════════ */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '130vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'clip',
          marginBottom: '-30vh',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/compliance-hero.jpg"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 40%',
            pointerEvents: 'none',
          }}
        />
        {/* Dark fade overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              linear-gradient(180deg, rgba(12,23,24,0.35) 0%, rgba(12,23,24,0.15) 25%, rgba(12,23,24,0.20) 50%, rgba(232,237,242,0.60) 75%, #E8EDF2 100%),
              linear-gradient(90deg, rgba(12,23,24,0.40) 0%, transparent 45%)
            `,
            pointerEvents: 'none',
          }}
        />

        {/* Hero content — centered */}
        <motion.div
          style={{
            position: 'relative',
            zIndex: 10,
            maxWidth: 800,
            padding: '160px 52px 96px',
            textAlign: 'center',
            opacity: heroOpacity,
            y: heroY,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
          >
            <Badge variant="gold" style={{ marginBottom: 28 }}>Compliance</Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.06 }}
            style={{ margin: '0 0 28px' }}
          >
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-brand), sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                letterSpacing: '-0.04em',
                lineHeight: 1.0,
                color: '#ECF0F2',
                textTransform: 'uppercase',
              }}
            >
              Built for
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-serif), Georgia, serif',
                fontWeight: 700,
                fontSize: 'clamp(2.8rem, 6.5vw, 5rem)',
                fontStyle: 'italic',
                lineHeight: 1.05,
                color: '#B8923A',
                marginTop: 4,
              }}
            >
              compliance.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.12 }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 'clamp(16px, 1.8vw, 18px)',
              fontWeight: 400,
              lineHeight: 1.65,
              color: 'rgba(236,240,242,0.55)',
              maxWidth: '48ch',
              margin: '0 auto 48px',
            }}
          >
            HMRC Software Developer Programme member. Direct CDS API integration.
            15-point compliance framework on every declaration.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.18 }}
            style={{
              paddingTop: 36,
              borderTop: '1px solid rgba(236,240,242,0.15)',
              display: 'flex',
              justifyContent: 'center',
              gap: 48,
              flexWrap: 'wrap',
            }}
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono), monospace',
                    fontWeight: 700,
                    fontSize: 28,
                    color: '#ECF0F2',
                    lineHeight: 1.2,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase' as const,
                    color: 'rgba(236,240,242,0.40)',
                    marginTop: 6,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════ Sections 2+3: Compliance + Regulatory — One continuous gradient ═══════════════ */}
      <section
        style={{
          position: 'relative',
          padding: '120px clamp(32px, 6vw, 88px) 140px',
          overflow: 'clip',
        }}
      >
        {/* Darkened curved-lines image — covers entire section, visible in bottom half */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/curved-lines-light.jpg"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.18) contrast(1.1) saturate(0)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        {/* Single seamless gradient: light top → dark bottom, masks image in top half */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, #E8EDF2 0%, #E0E6EC 5%, #CDD6E0 12%, #A8B6C4 22%, #7A8C9E 32%, #4E5E6E 42%, rgba(30,44,52,0.92) 52%, rgba(18,32,36,0.85) 62%, rgba(12,23,24,0.78) 72%, rgba(12,23,24,0.72) 85%, rgba(10,20,22,0.80) 100%)',
            zIndex: 1,
          }}
        />

        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 2 }}>

          {/* ── Part 1: Compliance checklist (light area at top) ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            style={{ marginBottom: 72 }}
          >
            <span style={{
              fontFamily: 'var(--font-mono), monospace',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: '#B8923A',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 20,
            }}>
              15-Point Framework
            </span>
            <h2 style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#0C1718',
              textTransform: 'uppercase',
              margin: '0 0 16px',
            }}>
              15 checks per{' '}
              <span style={{ color: '#1F8A8E' }}>declaration.</span>
            </h2>
            <p style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 15.5,
              color: 'rgba(12,23,24,0.50)',
              lineHeight: 1.7,
              maxWidth: '46ch',
              margin: 0,
            }}>
              Before any submission reaches HMRC, it passes through each of these automated checks.
            </p>
          </motion.div>

          {/* Checklist — 3 columns */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0 48px',
            marginBottom: 160,
          }}>
            {CHECKLIST_ITEMS.map((item, i) => {
              const isTopHalf = i < 8
              return (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ ...SPRING, delay: i * 0.03 }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 14,
                    padding: '18px 0',
                    borderBottom: '1px solid',
                    borderColor: isTopHalf ? 'rgba(12,23,24,0.08)' : 'rgba(236,240,242,0.08)',
                  }}
                >
                  <CheckCircle2 size={16} style={{
                    color: '#1F8A8E',
                    flexShrink: 0,
                    marginTop: 2,
                  }} />
                  <span style={{
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: 14,
                    lineHeight: 1.5,
                    color: isTopHalf ? 'rgba(12,23,24,0.65)' : 'rgba(236,240,242,0.60)',
                  }}>
                    {item}
                  </span>
                </motion.div>
              )
            })}
          </div>

          {/* ── Part 2: Regulatory cards (dark area at bottom) ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            style={{ marginBottom: 64, maxWidth: 500 }}
          >
            <span style={{
              fontFamily: 'var(--font-mono), monospace',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: '#B8923A',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 20,
            }}>
              Regulatory Coverage
            </span>
            <h2 style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#ECF0F2',
              textTransform: 'uppercase',
              margin: '0 0 16px',
            }}>
              Regulatory frameworks,{' '}
              <span style={{
                fontFamily: 'var(--font-serif), Georgia, serif',
                fontStyle: 'italic',
                fontWeight: 700,
                color: '#D4A84B',
                textTransform: 'none',
              }}>covered.</span>
            </h2>
            <p style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 15,
              color: 'rgba(236,240,242,0.45)',
              lineHeight: 1.7,
              margin: 0,
            }}>
              BTOM, CBAM, UK Global Tariff — all built into the platform natively.
            </p>
          </motion.div>

          {/* 2x2 card grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 20,
          }}>
            {REG_CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: i * 0.06 }}
                style={{
                  padding: '40px 36px',
                  borderRadius: 24,
                  background: 'rgba(255,255,255,0.03)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 24,
                }}>
                  <card.icon size={20} style={{ color: '#00C8AE', filter: 'drop-shadow(0 0 6px rgba(0,200,174,0.3))' }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display), sans-serif',
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#ECF0F2',
                  margin: '0 0 10px',
                  letterSpacing: '-0.01em',
                }}>
                  {card.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: 14,
                  color: 'rgba(236,240,242,0.45)',
                  lineHeight: 1.65,
                  margin: 0,
                }}>
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 5: Audit & Security — Light, IMG_4208 bg ═══════════════ */}
      <section
        style={{
          position: 'relative',
          padding: '140px clamp(32px, 6vw, 88px)',
          overflow: 'clip',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sculptural-wave-white.jpg"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        {/* Light overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(232,237,242,0.75) 0%, rgba(236,240,242,0.60) 50%, rgba(232,237,242,0.80) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            style={{ marginBottom: 64 }}
          >
            <span style={{
              fontFamily: 'var(--font-mono), monospace',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: '#B8923A',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 20,
            }}>
              Security & Audit
            </span>
            <h2 style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#0C1718',
              textTransform: 'uppercase',
              margin: '0 0 16px',
            }}>
              Institutional-grade{' '}
              <span style={{
                fontFamily: 'var(--font-serif), Georgia, serif',
                fontStyle: 'italic',
                fontWeight: 700,
                color: '#B8923A',
                textTransform: 'none',
              }}>security.</span>
            </h2>
            <p style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 15.5,
              color: 'rgba(12,23,24,0.50)',
              lineHeight: 1.7,
              maxWidth: '46ch',
              margin: 0,
            }}>
              UK-hosted, encrypted, GDPR compliant. Complete audit transparency from day one.
            </p>
          </motion.div>

          {/* 4 audit cards — horizontal row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
          }}>
            {AUDIT_ITEMS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                style={{
                  padding: '36px 28px',
                  borderRadius: 20,
                  background: 'rgba(255,255,255,0.55)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.70)',
                  boxShadow: '0 8px 32px rgba(12,23,24,0.06), inset 0 1px 0 rgba(255,255,255,0.80)',
                }}
              >
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'rgba(31,138,142,0.08)',
                  border: '1px solid rgba(31,138,142,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}>
                  <item.icon size={18} style={{ color: '#1F8A8E' }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display), sans-serif',
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#0C1718',
                  margin: '0 0 8px',
                  letterSpacing: '-0.01em',
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: 13.5,
                  color: 'rgba(12,23,24,0.50)',
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Editorial quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.12 }}
            style={{
              marginTop: 72,
              paddingTop: 40,
              borderTop: '1px solid rgba(12,23,24,0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 80,
            }}
          >
            <p style={{
              fontFamily: 'var(--font-serif), Georgia, serif',
              fontStyle: 'italic',
              fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
              color: 'rgba(12,23,24,0.60)',
              lineHeight: 1.5,
              margin: 0,
              maxWidth: '36ch',
            }}>
              Built on HMRC&apos;s Software Developer Programme framework, delivering institutional-grade compliance through direct CDS API integration.
            </p>
            <p style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 14,
              color: 'rgba(12,23,24,0.40)',
              lineHeight: 1.7,
              margin: 0,
              maxWidth: '38ch',
              flexShrink: 0,
            }}>
              Through immutable 7-year audit trails and UK-hosted infrastructure, we provide complete regulatory transparency. GDPR compliant, ICO registered, and aligned with BTOM and CBAM frameworks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ Section 6: Light CTA ═══════════════ */}
      <section
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, #E8EDF2 0%, #ECF0F2 30%, #F2F5F7 100%)',
          padding: 'clamp(120px, 18vh, 240px) clamp(32px, 6vw, 88px)',
        }}
      >
        {/* Subtle gold warmth */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(60% 50% at 50% 45%, rgba(184,146,58,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div
          style={{
            maxWidth: 640,
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            style={{ margin: '0 0 8px' }}
          >
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-brand), sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                color: '#0C1718',
              }}
            >
              Full compliance from day one.
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-serif), Georgia, serif',
                fontStyle: 'italic',
                fontWeight: 700,
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                lineHeight: 1.1,
                color: '#B8923A',
                marginTop: 4,
              }}
            >
              Start today.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 15,
              fontWeight: 400,
              color: 'rgba(12,23,24,0.45)',
              margin: '0 0 40px',
              lineHeight: 1.6,
            }}
          >
            10 free declarations. No credit card required.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.18 }}
          >
            <a
              href="/Login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 52,
                padding: '0 36px',
                borderRadius: 9999,
                background: 'linear-gradient(145deg, #0C1718 0%, #1A2E30 100%)',
                border: '1px solid rgba(12,23,24,0.20)',
                boxShadow: '0 8px 32px rgba(12,23,24,0.15), 0 2px 8px rgba(12,23,24,0.08)',
                color: '#ECF0F2',
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: 15,
                fontWeight: 700,
                textDecoration: 'none',
                cursor: 'pointer',
                gap: 8,
              }}
            >
              Get started
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
