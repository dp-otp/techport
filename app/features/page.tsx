'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Upload, Shield, Grid3x3, Zap, Code2, ClipboardList, CheckCircle2,
  FileText, ArrowUpRight, ChevronDown,
} from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Badge } from '@/components/ui/Badge'
import { DiagonalGrid } from '@/components/ui/patterns/DiagonalGrid'
import { CenterpieceSection } from '@/components/sections/CenterpieceSection'
import {
  WidgetStatusPill, WidgetXMLPreview, WidgetLiveFeed, WidgetClearanceTimer,
} from '@/components/ui/FloatingWidgets'

/* ── Animation springs ── */

const SPRING = { type: 'spring', stiffness: 50, damping: 20 } as const
const SPRING_SNAPPY = { type: 'spring', stiffness: 400, damping: 28 } as const

/* ── Feature steps data ── */

const featureSteps = [
  {
    icon: Upload,
    color: '#C49A2E',
    num: '01',
    title: 'Document Ingestion',
    description: 'Upload commercial invoices, packing lists, and transport documents in any format. PDF, XML, EDI, or direct API — Techport normalises everything.',
    tags: ['PDF', 'XML', 'EDI', 'API'],
  },
  {
    icon: Shield,
    color: '#2CB8D4',
    num: '02',
    title: 'EORI Validation',
    description: 'Real-time validation against the HMRC EORI registry. Invalid numbers caught before submission, not after.',
    tags: ['HMRC Registry', 'Real-time'],
  },
  {
    icon: Grid3x3,
    color: '#2CB8D4',
    num: '03',
    title: 'CPC Code Mapping',
    description: 'Automatic customs procedure code assignment based on goods type, origin, and trade agreement. All series supported.',
    tags: ['10', '11', '40', '71-series'],
  },
  {
    icon: Zap,
    color: '#C49A2E',
    num: '04',
    title: 'Legislative Monitoring',
    description: 'Continuous monitoring of BTOM, CBAM, and UK Global Tariff changes. Your declarations stay compliant as regulations evolve.',
    tags: ['BTOM', 'CBAM', 'Tariff'],
  },
  {
    icon: Code2,
    color: '#C49A2E',
    num: '05',
    title: 'CDS XML Generation',
    description: 'WCO Data Model compliant XML generated from validated data. Schema v3.6 with full namespace support.',
    tags: ['WCO DM', 'Schema v3.6'],
  },
  {
    icon: ClipboardList,
    color: '#2CB8D4',
    num: '06',
    title: 'Full Audit Trail',
    description: 'Complete 7-year immutable audit trail. Actions, changes, and submissions logged for full HMRC enquiry readiness.',
    tags: ['7 years', 'Immutable'],
  },
]

/* ── Document types data ── */

const documentTypes = [
  { title: 'Import Declaration (H1)', description: 'Full customs import entry with all required data elements for CDS.' },
  { title: 'Export Declaration (H2)', description: 'Pre-departure export declarations for UK goods leaving the territory.' },
  { title: 'Entry Summary (ENS)', description: 'Safety and security entry summary for inbound consignments.' },
  { title: 'Exit Summary (EXS)', description: 'Pre-departure safety and security data for outbound goods.' },
  { title: 'Transit (T1/T2)', description: 'Common and Union transit declarations for goods moving under duty suspension.' },
  { title: 'Warehouse (CW)', description: 'Customs warehousing declarations for duty deferral and storage.' },
  { title: 'Inward Processing (IP)', description: 'Relief declarations for goods imported for processing and re-export.' },
  { title: 'Temporary Admission (TA)', description: 'Time-limited duty relief for goods temporarily entering the territory.' },
]

/* ── Stats ── */

const stats = [
  { value: '60s', label: 'avg clearance' },
  { value: '99.8%', label: 'accuracy' },
  { value: '47 fields', label: 'auto-mapped' },
  { value: '100% CDS', label: 'compliant' },
]

/* ══════════════════════════════════════════════════════════════════ */

export default function FeaturesPage() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.35, 0.7], [1, 0.6, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.7], [0, 160])


  return (
    <main style={{ background: '#0B1015', minHeight: '100vh' }}>

      {/* ═══════════════ Section 1: Hero — Editorial Split ═══════════════ */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          background: '#0B1015',
          overflow: 'visible',
          padding: '104px 52px 104px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <motion.div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: 1400,
            margin: '0 auto',
            opacity: heroOpacity,
            y: heroY,
          }}
        >
          {/* Massive typography */}
          <motion.h1
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...SPRING }}
            style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.0,
              color: '#F0EDE8',
              margin: '0 0 72px',
              textTransform: 'uppercase',
            }}
          >
            The full<br />
            workflow.<span style={{ background: 'linear-gradient(135deg, #C49A2E 0%, #00C8AE 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>*</span>
          </motion.h1>

          {/* Gold accent line under heading */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ ...SPRING, delay: 0.10 }}
            style={{
              width: 64,
              height: 1,
              background: 'linear-gradient(to right, #C49A2E, rgba(196,154,46,0.20))',
              marginBottom: 56,
              transformOrigin: 'left center',
            }}
          />

          {/* Feature pills — 3-column grid below title */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
          }}>
            {[
              { icon: Upload, label: 'Document Ingestion', sub: 'PDF, XML, EDI, API' },
              { icon: Shield, label: 'EORI Validation', sub: 'HMRC Registry, Real-time' },
              { icon: Grid3x3, label: 'CPC Code Mapping', sub: '10, 11, 40, 71-series' },
              { icon: Zap, label: 'Legislative Monitoring', sub: 'BTOM, CBAM, Tariff' },
              { icon: Code2, label: 'CDS XML Generation', sub: 'WCO DM, Schema v3.6' },
              { icon: ClipboardList, label: 'Full Audit Trail', sub: '7 years, Immutable' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING, delay: 0.14 + i * 0.06 }}
                style={{
                  padding: '24px 28px',
                  borderRadius: '16px',
                  border: '1px solid rgba(0,200,174,0.10)',
                  background: 'rgba(0,0,0,0.40)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                }}
              >
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'rgba(15,30,46,0.25)',
                  border: '1px solid rgba(0,200,174,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <item.icon size={16} style={{ color: '#C49A2E' }} />
                </div>
                <div>
                  <p style={{
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#F0EDE8',
                    margin: '0 0 4px',
                  }}>
                    {item.label}
                  </p>
                  <p style={{
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: 11,
                    color: 'rgba(60,90,140,0.55)',
                    letterSpacing: '0.04em',
                    margin: 0,
                  }}>
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ═══════════════ Dark sculptural wrapper — timeline + centerpiece ═══════════════ */}
      <div style={{ position: 'relative', overflow: 'clip' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sculptural-waves-dark.jpg"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.8)',
            pointerEvents: 'none',
          }}
        />

        {/* Slow fade from hero dark into sculptural — background only */}
        <div aria-hidden="true" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '80vh',
          zIndex: 1,
          background: `linear-gradient(to bottom,
            #0B1015 0%,
            #0B1015 5%,
            rgba(11,16,21,0.98) 10%,
            rgba(11,16,21,0.95) 15%,
            rgba(11,16,21,0.91) 20%,
            rgba(11,16,21,0.86) 25%,
            rgba(11,16,21,0.80) 30%,
            rgba(11,16,21,0.72) 36%,
            rgba(11,16,21,0.63) 42%,
            rgba(11,16,21,0.53) 48%,
            rgba(11,16,21,0.42) 55%,
            rgba(11,16,21,0.32) 62%,
            rgba(11,16,21,0.22) 70%,
            rgba(11,16,21,0.14) 77%,
            rgba(11,16,21,0.08) 84%,
            rgba(11,16,21,0.04) 90%,
            rgba(11,16,21,0.01) 95%,
            transparent 100%
          )`,
          pointerEvents: 'none',
        }} />

      {/* ═══════════════ Section 2: Feature Timeline ═══════════════ */}
      <section
        id="features"
        style={{
          position: 'relative',
          zIndex: 2,
          padding: 'clamp(104px, 14vh, 180px) clamp(52px, 5vw, 80px)',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
          }}
        >
          {/* LEFT: Sticky info */}
          <div style={{ position: 'sticky', top: 104, alignSelf: 'start' }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING }}
            >
              <Badge variant="gold" style={{ marginBottom: 24 }}>What We Do</Badge>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: 0.08 }}
              style={{
                fontFamily: 'var(--font-brand), sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                margin: '0 0 20px',
              }}
            >
              <span style={{ color: '#F0EDE8' }}>Six capabilities.</span>
              <br />
              <span style={{ color: 'rgba(196,184,160,0.85)' }}>
                One platform.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: 0.14 }}
              style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: 15,
                fontWeight: 400,
                color: 'rgba(240,237,232,0.50)',
                lineHeight: 1.7,
                maxWidth: '42ch',
                margin: '0 0 32px',
              }}
            >
              From document upload to HMRC acceptance — Techport automates the full declaration lifecycle. Validated, logged, and CDS-compliant at each step.
            </motion.p>

            {/* Gold indicator card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: 0.20 }}
              style={{
                borderRadius: 16,
                border: '1px solid rgba(196,154,46,0.18)',
                background: 'rgba(196,154,46,0.06)',
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <Zap size={20} color="#C49A2E" strokeWidth={1.8} />
              <span
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'rgba(240,237,232,0.72)',
                  lineHeight: 1.5,
                }}
              >
                47 declaration fields mapped automatically
              </span>
            </motion.div>

            {/* Dark neon glassmorphism widget cluster — compact */}
            <div style={{
              marginTop: 32,
              padding: '20px 22px',
              borderRadius: 16,
              background: 'linear-gradient(145deg, rgba(196,154,46,0.06) 0%, rgba(0,0,0,0.50) 40%, rgba(10,14,18,0.80) 100%)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(196,154,46,0.10)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.40), inset 0 1px 0 rgba(196,154,46,0.08)',
            }}>
              {/* Stats row */}
              <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                <div style={{ flex: 1, padding: '12px 14px', borderRadius: 10, background: 'rgba(196,154,46,0.05)', border: '1px solid rgba(196,154,46,0.10)' }}>
                  <p style={{ fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 22, fontWeight: 700, color: '#C49A2E', margin: '0 0 2px', letterSpacing: '-0.03em', lineHeight: 1 }}>60s</p>
                  <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 9, color: 'rgba(196,174,130,0.45)', letterSpacing: '0.10em', textTransform: 'uppercase', margin: 0 }}>Clearance</p>
                </div>
                <div style={{ flex: 1, padding: '12px 14px', borderRadius: 10, background: 'rgba(196,154,46,0.05)', border: '1px solid rgba(196,154,46,0.10)' }}>
                  <p style={{ fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 22, fontWeight: 700, color: '#C49A2E', margin: '0 0 2px', letterSpacing: '-0.03em', lineHeight: 1 }}>99.8%</p>
                  <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 9, color: 'rgba(196,174,130,0.45)', letterSpacing: '0.10em', textTransform: 'uppercase', margin: 0 }}>Accuracy</p>
                </div>
              </div>
              {/* Status */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#C49A2E', boxShadow: '0 0 6px rgba(196,154,46,0.50)' }} />
                  <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 11, fontWeight: 600, color: 'rgba(196,174,130,0.60)' }}>CDS API — Live</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#C49A2E', boxShadow: '0 0 6px rgba(196,154,46,0.50)' }} />
                  <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 11, fontWeight: 600, color: 'rgba(196,174,130,0.60)' }}>EORI — Live</span>
                </div>
              </div>
              <div style={{ marginTop: 12, height: 1, background: 'linear-gradient(to right, rgba(196,154,46,0.20), transparent)' }} />
              <div style={{ marginTop: 10, display: 'flex', justifyContent: 'flex-end' }}>
                <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 10, fontWeight: 600, color: '#C49A2E' }}>All operational →</span>
              </div>
            </div>

          </div>

          {/* RIGHT: 6 feature steps as vertical timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {featureSteps.map((step, i) => {
              const Icon = step.icon
              const isLast = i === featureSteps.length - 1
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ ...SPRING, delay: i * 0.07 }}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 20,
                  }}
                >
                  {/* Icon column: circle + connector line */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background: 'rgba(120,140,160,0.08)',
                        border: '1px solid rgba(120,140,160,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={20} color={step.color} strokeWidth={1.8} style={{ filter: `drop-shadow(0 0 6px ${step.color})` }} />
                    </div>
                    {!isLast && (
                      <div
                        style={{
                          width: 1,
                          flex: 1,
                          minHeight: 40,
                          background: 'rgba(120,140,160,0.12)',
                        }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ paddingBottom: isLast ? 0 : 48, paddingTop: 4 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono), monospace',
                        fontSize: 12,
                        fontWeight: 500,
                        letterSpacing: '0.10em',
                        color: 'rgba(196,154,46,0.40)',
                        display: 'block',
                        marginBottom: 8,
                      }}
                    >
                      {step.num}
                    </span>

                    <h3
                      style={{
                        fontFamily: 'var(--font-brand), sans-serif',
                        fontWeight: 700,
                        fontSize: 19,
                        color: 'rgba(196,184,160,0.90)',
                        margin: '0 0 10px',
                        letterSpacing: '-0.01em',
                        lineHeight: 1.3,
                      }}
                    >
                      {step.title}
                    </h3>

                    <p
                      style={{
                        fontFamily: 'var(--font-sans), sans-serif',
                        fontSize: 15,
                        fontWeight: 400,
                        color: 'rgba(240,237,232,0.48)',
                        lineHeight: 1.7,
                        margin: '0 0 14px',
                        maxWidth: '44ch',
                      }}
                    >
                      {step.description}
                    </p>

                    {/* Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {step.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontFamily: 'var(--font-mono), monospace',
                            fontSize: 11,
                            fontWeight: 500,
                            padding: '4px 10px',
                            borderRadius: 9999,
                            background: 'rgba(196,154,46,0.04)',
                            border: '1px solid rgba(196,154,46,0.12)',
                            color: 'rgba(196,174,130,0.55)',
                            letterSpacing: '0.02em',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

      </section>

      {/* ═══════════════ IN2ORBITS Centerpiece Section ═══════════════ */}
      <CenterpieceSection
        glassmorphism={true}
        leftText="Founded on the principle that customs compliance should be automatic, not manual. We've built an integrated platform that transforms raw trade documents into validated CDS declarations through verification, mapping, and continuous monitoring."
        rightText="Through detailed audit trails, we provide transparency at every step of the declaration journey and offer comprehensive compliance reports to track and verify the regulatory accuracy of our processes."
        dotColor="#00C8AE"
        backgroundColor="transparent"
      />

      </div>{/* end dark sculptural wrapper */}

      {/* ═══════════════ Section 4: Document Types — Editorial Redesign ═══════════════ */}
      <section
        style={{
          position: 'relative',
          background: '#000000',
          borderTop: '1px solid rgba(196,154,46,0.08)',
          padding: '120px 52px 160px',
          overflow: 'hidden',
        }}
      >
        {/* Bottom fade into CTA */}
        <div aria-hidden="true" style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '250px',
          background: 'linear-gradient(to bottom, transparent, #000000)',
          zIndex: 2, pointerEvents: 'none',
        }} />
        {/* Subtle warm glow */}
        <div aria-hidden="true" style={{
          position: 'absolute',
          top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: 800, height: 400,
          background: 'radial-gradient(ellipse, rgba(196,154,46,0.03) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>

          {/* 2-col header: massive heading left, subtitle right */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
            alignItems: 'end',
            marginBottom: 72,
            paddingBottom: 40,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <motion.h2
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={SPRING}
              style={{
                fontFamily: 'var(--font-brand), sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.0,
                color: '#F0EDE8',
                margin: 0,
                textTransform: 'uppercase',
              }}
            >
              All document<br />types.<span style={{ color: '#C49A2E' }}>*</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: 0.10 }}
              style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: 15,
                color: 'rgba(240,237,232,0.45)',
                lineHeight: 1.7,
                margin: 0,
                maxWidth: '40ch',
              }}
            >
              From commercial invoices to EUR.1 certificates — every trade document ingested, validated, and converted to CDS-compliant XML.
            </motion.p>
          </div>

          {/* 2-row grid: 4 top, 4 bottom — minimal dark cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 1,
          }}>
            {documentTypes.map((doc, i) => (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ ...SPRING, delay: i * 0.05 }}
                style={{
                  padding: '32px 28px',
                  background: 'rgba(255,255,255,0.02)',
                  borderRight: i % 4 !== 3 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 12,
                }}>
                  <FileText size={16} style={{ color: '#C49A2E', flexShrink: 0 }} />
                  <span style={{
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#F0EDE8',
                  }}>
                    {doc.title}
                  </span>
                </div>
                <p style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: 13,
                  color: 'rgba(240,237,232,0.35)',
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  {doc.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom stat bar */}
          <div style={{
            marginTop: 48,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 0',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ display: 'flex', gap: 32 }}>
              {[
                { val: '8', label: 'Document types' },
                { val: '47', label: 'Fields extracted' },
                { val: '100%', label: 'CDS coverage' },
              ].map(s => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 20, fontWeight: 700, color: '#C49A2E', letterSpacing: '-0.02em' }}>{s.val}</span>
                  <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 10, color: 'rgba(240,237,232,0.30)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</span>
                </div>
              ))}
            </div>
            <a
              href="/Login"
              style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: 12,
                fontWeight: 600,
                color: '#C49A2E',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              Start free trial <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 5: CTA ═══════════════ */}
      <section
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, #000000 0%, #04070C 15%, #070C14 35%, #0A1018 55%, #0C1420 80%, #0E1724 100%)',
          padding: 'clamp(120px, 18vh, 240px) clamp(52px, 5vw, 80px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Gold atmosphere — single full-coverage layer with blended gradients */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(80% 70% at 50% 40%, rgba(184,146,58,0.13) 0%, rgba(184,146,58,0.06) 40%, transparent 80%),
            radial-gradient(60% 50% at 75% 25%, rgba(196,154,46,0.08) 0%, transparent 70%),
            radial-gradient(55% 55% at 25% 75%, rgba(184,146,58,0.06) 0%, transparent 70%)
          `,
          pointerEvents: 'none',
          filter: 'blur(80px)',
        }} />
        <div style={{ maxWidth: 800, textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              margin: '0 0 20px',
            }}
          >
            <span style={{ color: '#ECF0F2' }}>10 free declarations.</span>
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #00C8AE 0%, #3B82F6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Start today.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.08 }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 15,
              fontWeight: 400,
              color: 'rgba(240,237,232,0.45)',
              lineHeight: 1.6,
              margin: '0 0 40px',
            }}
          >
            No credit card required. Full platform access for your first 10 declarations.
          </motion.p>

          {/* FORMA-style geometric card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.12 }}
            style={{
              borderRadius: 20,
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(0,200,174,0.08) 0%, rgba(11,16,21,0.95) 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
              marginBottom: 48,
              padding: '32px 36px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 24,
              alignItems: 'center',
              textAlign: 'left',
            }}
          >
            {/* Left: icon + description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <FileText size={24} color="#00C8AE" strokeWidth={1.6} />
              <p
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: 13,
                  fontWeight: 400,
                  color: 'rgba(240,237,232,0.50)',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Complete CDS workflow from upload to HMRC acceptance. 8 document types, all trade lanes supported.
              </p>
            </div>

            {/* Middle: serif italic text */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <p
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontStyle: 'italic',
                  fontSize: 18,
                  fontWeight: 400,
                  color: '#F0EDE8',
                  lineHeight: 1.4,
                  margin: 0,
                  textAlign: 'center',
                }}
              >
                Full automation.<br />Built to spec.
              </p>
            </div>

            {/* Right: stat + arrow button */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'var(--font-brand), sans-serif',
                  fontSize: 40,
                  fontWeight: 800,
                  color: '#F0EDE8',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                }}
              >
                60s
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'rgba(240,237,232,0.35)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                AVG
              </span>
              <a
                href="/Login"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  color: '#F0EDE8',
                  textDecoration: 'none',
                  marginTop: 4,
                  transition: 'background 0.2s ease',
                }}
              >
                <ArrowUpRight size={18} strokeWidth={1.8} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.16 }}
          >
            <a
              href="/Login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 52,
                padding: '0 40px',
                borderRadius: 9999,
                background: 'linear-gradient(145deg, rgba(196,154,46,0.15) 0%, rgba(10,10,8,0.95) 100%)',
                border: '1px solid rgba(196,154,46,0.25)',
                boxShadow: '8px 8px 24px rgba(0,0,0,0.50), -4px -4px 12px rgba(196,154,46,0.06), inset 0 1px 0 rgba(196,154,46,0.15)',
                color: '#C49A2E',
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: 15,
                fontWeight: 600,
                textDecoration: 'none',
                letterSpacing: '0.01em',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
            >
              Get Started Free
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
