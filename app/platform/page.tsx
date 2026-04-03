'use client'

import { motion, useScroll, useTransform, useInView, type MotionValue } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import {
  Upload, ScanLine, CheckCircle2, FileText, Ship, Plane, Package,
  Code2, Shield, Database, Zap, Clock, FileCheck,
  Grid3x3, Lock, Cloud, ArrowUpRight
} from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Badge } from '@/components/ui/Badge'
import { WidgetStatusPill, WidgetClearanceTimer, WidgetLiveFeed, WidgetXMLPreview, WidgetEORIBadge, WidgetComplianceBadge } from '@/components/ui/FloatingWidgets'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }
const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 400, damping: 28 }

/* ─── Data ─────────────────────────────────────────────────────────────── */

const workflowSteps = [
  { number: '01', icon: Upload, color: '#C49A2E', title: 'Document Upload', description: 'Upload commercial invoices, packing lists, bills of lading, air waybills, CMRs, or EUR.1 certificates. Any format — PDF, XML, EDI, or structured data via API.', tags: ['PDF', 'XML', 'EDI', 'API'] },
  { number: '02', icon: ScanLine, color: '#00C8AE', title: 'AI Field Extraction', description: 'Deterministic extraction of all 47 declaration fields. Commodity descriptions, consignee details, country of origin, statistical values — extracted in under 30 seconds.', tags: ['47 fields', '< 30s', '99.8%'] },
  { number: '03', icon: CheckCircle2, color: '#00C8AE', title: 'EORI & Compliance', description: 'Real-time EORI validation against HMRC registries. CPC code selection from 10, 11, 40, and 71-series. Preference origin verified. All results cached for audit.', tags: ['EORI', 'CPC codes', 'Origin'] },
  { number: '04', icon: Code2, color: '#C49A2E', title: 'CDS XML Generation', description: "CDS-schema-compliant XML built against HMRC's WCO Data Model. Tags, namespaces, and attributes — precisely to specification.", tags: ['WCO DM', 'Schema v3.6'] },
  { number: '05', icon: Shield, color: '#00C8AE', title: 'HMRC Submission', description: 'Direct submission to HMRC via CDS API. Response handling, error mapping, and resubmission logic built in. Average clearance: 60 seconds.', tags: ['CDS API', '60s avg', 'Auto-retry'] },
]

const documentTypes = [
  { icon: FileText, title: 'Commercial Invoice', description: 'Primary trade document — value, quantity, seller/buyer details' },
  { icon: Package, title: 'Packing List', description: 'Weight, dimensions, packaging marks, item-level breakdown' },
  { icon: Ship, title: 'Bill of Lading', description: 'Sea freight — carrier, consignment route, container details' },
  { icon: Plane, title: 'Air Waybill', description: 'Air freight — IATA-compliant AWB with flight and routing data' },
  { icon: FileCheck, title: 'EUR.1 / ATR Certificates', description: 'Preference origin certificates for tariff preference claims' },
  { icon: FileText, title: 'CMR / Road Consignment', description: 'Road freight — CMR note with crossing point and goods info' },
  { icon: Database, title: 'Customs Entry (XML/EDI)', description: 'Direct structured data input — zero re-keying required' },
  { icon: Grid3x3, title: 'Combined Entries', description: 'Multi-item, multi-document declarations consolidated' },
]

const compliancePoints = [
  'HMRC CDS field mapping — all 47 declaration data elements',
  'WCO Data Model 3.6 schema compliance',
  'EORI validation — real-time HMRC registry check',
  '10, 11, 40, 71-series CPC code selection',
  'Commodity code validation — UK Global Tariff 2024',
  'Statistical value calculation to HMRC methodology',
  'Country of origin verification against preference rules',
  'Consignee / declarant EORI cross-reference',
  'Transport mode and means code mapping',
  'Container number and seal validation',
  'Customs warehouse authorisation checks',
  'IPR/OPR procedure eligibility verification',
  'BTOM (Border Target Operating Model) compliance',
  'CBAM (Carbon Border Adjustment Mechanism) integration',
  'Full 7-year immutable audit trail per HMRC requirement',
]

const infraCards = [
  { icon: Shield, title: 'HMRC CDS API', subtitle: 'Direct submission — no third-party relay', color: '#00C8AE' },
  { icon: Cloud, title: 'Microsoft Azure', subtitle: 'UK region, ISO 27001 certified infrastructure', color: 'rgba(236,240,242,0.55)' },
  { icon: Lock, title: 'UK GDPR', subtitle: 'ICO-registered, data stays in the UK', color: '#C49A2E' },
  { icon: Zap, title: 'REST + SOAP APIs', subtitle: 'Connect your TMS, WMS, or ERP system', color: '#00C8AE' },
]

const heroStats = [
  { value: '60s', label: 'Avg. Clearance' },
  { value: '99.8%', label: 'Accuracy Rate' },
  { value: '47', label: 'Fields Mapped' },
  { value: '100%', label: 'CDS Compliant' },
]

/* ─── Components ───────────────────────────────────────────────────────── */

function WorkflowDot({ index, activeIndex }: { index: number; activeIndex: MotionValue<number> }) {
  const closeness = useTransform(activeIndex, (v: number) => 1 - Math.min(Math.abs(v - index), 1))
  const dotScale = useTransform(closeness, [0, 1], [1, 1.5])
  const dotOpacity = useTransform(closeness, [0, 1], [0.25, 1])
  return (
    <motion.div style={{
      width: '8px', height: '8px', borderRadius: '50%',
      background: '#00C8AE',
      scale: dotScale,
      opacity: dotOpacity,
    }} />
  )
}

function WorkflowCard({ step, index, activeIndex }: { step: typeof workflowSteps[0]; index: number; activeIndex: MotionValue<number> }) {
  // Distance from active position drives scale, opacity, and x offset
  const distance = useTransform(activeIndex, (v: number) => index - v)
  const x = useTransform(distance, [-2, -1, 0, 1, 2], [-700, -520, 0, 520, 700])
  const scale = useTransform(distance, [-2, -1, 0, 1, 2], [0.7, 0.82, 1, 0.82, 0.7])
  const opacity = useTransform(distance, [-2, -1, 0, 1, 2], [0, 0.4, 1, 0.4, 0])
  const zIndex = useTransform(distance, (d: number) => 10 - Math.round(Math.abs(d)))
  // Subtle vertical offset — further cards drift down slightly
  const cardY = useTransform(distance, [-2, -1, 0, 1, 2], [30, 12, 0, 12, 30])

  return (
    <motion.div
      style={{
        position: 'absolute',
        x, y: cardY, scale, opacity, zIndex,
        width: '480px',
        borderRadius: '28px',
        background: 'rgba(0,0,0,0.45)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.08)',
        padding: '48px 40px',
        overflow: 'hidden',
        willChange: 'transform, opacity',
      }}
    >
      {/* Huge step number background */}
      <span style={{
        position: 'absolute',
        top: '-10px',
        right: '16px',
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '140px',
        fontWeight: 900,
        color: 'rgba(255,255,255,0.03)',
        lineHeight: 1,
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        {step.number}
      </span>

      {/* Icon */}
      <div style={{
        width: '52px', height: '52px', borderRadius: '14px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '24px',
      }}>
        <step.icon size={22} style={{ color: step.color, filter: `drop-shadow(0 0 6px ${step.color})` }} />
      </div>

      {/* Step number small */}
      <span style={{
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '12px',
        fontWeight: 600,
        color: step.color,
        letterSpacing: '0.08em',
        display: 'block',
        marginBottom: '8px',
      }}>
        STEP {step.number}
      </span>

      {/* Title */}
      <h3 style={{
        fontFamily: 'var(--font-display), sans-serif',
        fontWeight: 700,
        fontSize: '24px',
        color: '#ECF0F2',
        letterSpacing: '-0.01em',
        margin: '0 0 14px',
      }}>
        {step.title}
      </h3>

      {/* Description */}
      <p style={{
        fontFamily: 'var(--font-sans), sans-serif',
        fontSize: '14.5px',
        color: 'rgba(236,240,242,0.50)',
        lineHeight: 1.7,
        margin: '0 0 24px',
      }}>
        {step.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {step.tags.map(tag => (
          <span key={tag} style={{
            fontFamily: 'var(--font-mono), monospace', fontSize: '11px', letterSpacing: '0.04em',
            padding: '4px 12px', borderRadius: '9999px',
            border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)',
            color: 'rgba(236,240,242,0.35)',
          }}>
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function PlatformPage() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 80])

  // Workflow carousel scroll
  const workflowScrollRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: workflowProgress } = useScroll({ target: workflowScrollRef, offset: ['start start', 'end end'] })
  // Map scroll to active card index (0 to 4), with tail room for fade-out
  const activeIndex = useTransform(workflowProgress, [0, 0.85], [0, workflowSteps.length - 1])
  // Subtle upward drift as you scroll
  const workflowDriftY = useTransform(workflowProgress, [0, 1], [40, -60])
  // Fade out at the very end
  const workflowFadeOut = useTransform(workflowProgress, [0.88, 1], [1, 0])

  // Compliance counter
  const complianceRef = useRef<HTMLDivElement>(null)
  const complianceInView = useInView(complianceRef, { once: true })
  const [complianceCount, setComplianceCount] = useState(0)

  useEffect(() => {
    if (complianceInView) {
      let current = 0
      const interval = setInterval(() => {
        current += 1
        setComplianceCount(current)
        if (current >= 15) clearInterval(interval)
      }, 80)
      return () => clearInterval(interval)
    }
  }, [complianceInView])

  return (
    <main style={{ background: '#080C14', minHeight: '100vh' }}>

      {/* ═══ Section 1: Hero — Neuralink-style, globe right, text left ═══ */}
      <section
        ref={heroRef}
        style={{
          position: 'relative', minHeight: '100vh',
          overflow: 'hidden',
          display: 'flex', alignItems: 'center',
          padding: '120px 52px 80px',
        }}
      >
        {/* Globe — centered background, transparent PNG */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <motion.img
          src="/images/globe-wireframe.png"
          alt=""
          aria-hidden="true"
          initial={{ scale: 1.08, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: '100%', left: '68%',
            width: 'clamp(600px, 70vw, 1000px)',
            height: 'auto',
            objectFit: 'contain',
            pointerEvents: 'none',
            zIndex: 1,
            opacity: 0.55,
            y: heroY,
            x: '-50%',
            marginTop: '-50%',
          }}
        />

        {/* Left content */}
        <motion.div style={{ position: 'relative', zIndex: 10, width: '100%', opacity: heroOpacity, y: heroY }}>
          {/* Small subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 'clamp(16px, 2vw, 22px)',
              fontWeight: 400,
              color: 'rgba(236,240,242,0.45)',
              lineHeight: 1.45,
              maxWidth: '26ch',
              marginBottom: 32,
            }}
          >
            The complete CDS workflow, built for precision.
          </motion.p>

          {/* Massive Orbitron title */}
          <motion.h1
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.08 }}
            style={{ margin: '0 0 44px' }}
          >
            <span style={{ display: 'block', fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 'clamp(3.5rem, 9vw, 8rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.88, color: '#ECF0F2', textTransform: 'uppercase' }}>
              CDS
            </span>
            <span style={{ display: 'block', fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 'clamp(3.5rem, 9vw, 8rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.88, color: '#ECF0F2', textTransform: 'uppercase' }}>
              Workflow
            </span>
            <span style={{ display: 'block', fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 'clamp(3.5rem, 9vw, 8rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.88, textTransform: 'uppercase', background: 'linear-gradient(135deg, #00C8AE 0%, #C49A2E 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Platform.
            </span>
          </motion.h1>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.16 }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 15, color: 'rgba(236,240,242,0.38)',
              lineHeight: 1.7, maxWidth: '44ch', marginBottom: 40,
            }}
          >
            From document upload to HMRC acceptance in 60 seconds. One platform for every UK customs declaration — import, export, transit, and warehouse entries.
          </motion.p>

          {/* CTA link */}
          <motion.a
            href="/Login"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.24 }}
            whileHover={{ y: -2 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontFamily: 'var(--font-sans), sans-serif', fontSize: 14, fontWeight: 600,
              color: '#ECF0F2', textDecoration: 'none',
              borderBottom: '1px solid rgba(236,240,242,0.30)', paddingBottom: 6,
              transition: 'border-color 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#ECF0F2'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(236,240,242,0.30)'}
          >
            Start engineering →
          </motion.a>
        </motion.div>
      </section>

      {/* ═══ Section 2: Workflow — CAROUSEL WITH PEEK ═══ */}
      <div id="workflow" ref={workflowScrollRef} style={{ height: '400vh', position: 'relative' }}>
        <div style={{
          position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
        }}>
          {/* Background image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/abstract-teal-curves.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              objectFit: 'cover', filter: 'brightness(0.8)', zIndex: 0,
            }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,20,0.70)', zIndex: 1 }} />

          {/* Pinned heading top-left */}
          <motion.div style={{ position: 'absolute', top: '52px', left: '52px', zIndex: 3, opacity: workflowFadeOut }}>
            <h2 style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.0,
              color: '#ECF0F2',
              textTransform: 'uppercase',
              margin: '0 0 12px',
            }}>
              THE WORKFLOW<span style={{ color: '#C49A2E' }}>*</span>
            </h2>
            <p style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '15px',
              color: 'rgba(236,240,242,0.50)',
              lineHeight: 1.7,
              maxWidth: '340px',
              margin: 0,
            }}>
              The same validated path for each declaration. Upload to HMRC acceptance in 60 seconds.
            </p>
          </motion.div>

          {/* Step indicator — top right */}
          <motion.div style={{
            position: 'absolute', top: '60px', right: '52px', zIndex: 3,
            display: 'flex', gap: '8px', alignItems: 'center',
            opacity: workflowFadeOut,
          }}>
            {workflowSteps.map((_, i) => (
              <WorkflowDot key={i} index={i} activeIndex={activeIndex} />
            ))}
          </motion.div>

          {/* Carousel container — centered cards with upward drift */}
          <motion.div style={{
            position: 'absolute', inset: 0, zIndex: 2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            y: workflowDriftY,
            opacity: workflowFadeOut,
          }}>
            {workflowSteps.map((step, i) => (
              <WorkflowCard key={step.number} step={step} index={i} activeIndex={activeIndex} />
            ))}
          </motion.div>

          {/* Bottom fade for end transition */}
          <motion.div
            aria-hidden="true"
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px',
              background: 'linear-gradient(to bottom, transparent, #080C14)',
              zIndex: 4, pointerEvents: 'none',
              opacity: useTransform(workflowProgress, [0.85, 1], [0, 1]),
            }}
          />
        </div>
      </div>


      {/* ═══ Section 4: Document Types — EDITORIAL SPLIT ═══ */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'clip',
        display: 'flex',
      }}>
        {/* Background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/abstract-white-bg.avif"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', zIndex: 0,
          }}
        />
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: 'linear-gradient(90deg, rgba(236,240,242,0.30) 0%, rgba(236,240,242,0.70) 45%, rgba(240,243,247,0.92) 100%)',
        }} />

        {/* Left — Sculptural image, bleeds to edge */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ ...SPRING }}
          style={{
            position: 'relative', zIndex: 2,
            width: '44%', flexShrink: 0,
            overflow: 'hidden',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/sculptural-waves-light.jpg"
            alt=""
            aria-hidden="true"
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center center',
              display: 'block',
            }}
          />
          {/* Soft fade into content side */}
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, transparent 50%, rgba(240,243,247,0.95) 100%)',
          }} />
          {/* Bottom fade */}
          <div aria-hidden="true" style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%',
            background: 'linear-gradient(to top, rgba(240,243,247,0.80), transparent)',
          }} />
        </motion.div>

        {/* Right — Content */}
        <div style={{
          position: 'relative', zIndex: 2,
          flex: 1,
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: '120px 72px 120px 52px',
        }}>
          {/* Editorial heading */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING }}
            style={{
              fontFamily: 'var(--font-mono), monospace',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: '#B8923A',
              textTransform: 'uppercase',
              margin: '0 0 24px',
            }}
          >
            8 formats supported
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.06 }}
            style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#0C1718',
              margin: '0 0 20px',
            }}
          >
            8 document types,{' '}
            <span style={{ color: '#1F8A8E' }}>supported.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.10 }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '15.5px',
              color: 'rgba(12,23,24,0.50)',
              lineHeight: 1.7,
              margin: '0 0 48px',
              maxWidth: '400px',
            }}
          >
            Upload any format and let the platform handle extraction, validation, and mapping.
          </motion.p>

          {/* Document type list — clean, editorial */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0px', maxWidth: '480px' }}>
            {documentTypes.map((doc, i) => (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ ...SPRING, delay: 0.12 + i * 0.04 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '20px',
                  padding: '18px 0',
                  borderBottom: i < documentTypes.length - 1 ? '1px solid rgba(12,23,24,0.06)' : 'none',
                }}
              >
                <doc.icon size={18} style={{ color: '#1F8A8E', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <span style={{
                    fontFamily: 'var(--font-display), sans-serif',
                    fontSize: '15px',
                    fontWeight: 700,
                    color: '#0C1718',
                    letterSpacing: '-0.01em',
                  }}>
                    {doc.title}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: '13px',
                    color: 'rgba(12,23,24,0.40)',
                    marginLeft: '12px',
                  }}>
                    {doc.description}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Gold stat bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.20 }}
            style={{
              display: 'flex',
              gap: '40px',
              padding: '32px 0 0',
              marginTop: '12px',
            }}
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '22px', fontWeight: 700, color: '#B8923A', display: 'block', lineHeight: 1 }}>{stat.value}</span>
                <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', color: 'rgba(12,23,24,0.38)', letterSpacing: '0.04em' }}>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ Section 5: Compliance — COUNTER ANIMATION ═══ */}
      <section style={{
        position: 'relative',
        padding: '100px 52px 120px',
        overflow: 'clip',
      }}>
        {/* Continuation of abstract white background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/abstract-white-bg.avif"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center bottom', zIndex: 0,
            transform: 'scaleX(-1)',
          }}
        />
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: 'linear-gradient(180deg, rgba(240,243,247,0.55) 0%, rgba(232,237,242,0.50) 50%, rgba(224,232,239,0.80) 100%)',
        }} />
        {/* Subtle teal radial glow behind counter */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(0,200,174,0.06) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 1,
        }} />

        <div ref={complianceRef} style={{ maxWidth: '1080px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          {/* Huge animated counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ ...SPRING }}
            style={{ marginBottom: '12px' }}
          >
            <span style={{
              fontFamily: 'var(--font-mono), monospace',
              fontSize: 'clamp(120px, 20vw, 240px)',
              fontWeight: 900,
              lineHeight: 1,
              display: 'block',
              background: 'linear-gradient(180deg, #1F8A8E 0%, #0C5C5F 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              {complianceCount}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.08 }}
            style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#0C1718',
              margin: '0 0 12px',
              textTransform: 'uppercase',
            }}
          >
            compliance checks
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.12 }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '15px',
              color: 'rgba(12,23,24,0.50)',
              lineHeight: 1.7,
              margin: '0 auto 56px',
              maxWidth: '420px',
            }}
          >
            on every declaration, before submission to HMRC.
          </motion.p>

          {/* 3 highlight cards */}
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: 'EORI Validation', desc: 'Real-time HMRC registry check on every declaration' },
              { label: 'CDS Schema v3.6', desc: 'WCO Data Model compliance verified before submission' },
              { label: '7-Year Audit Trail', desc: 'Immutable records per HMRC legal requirement' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: 0.16 + i * 0.08 }}
                whileHover={{ y: -3 }}
                style={{
                  flex: '1 1 280px',
                  maxWidth: '340px',
                  padding: '32px 28px',
                  borderRadius: '20px',
                  background: 'rgba(255,255,255,0.60)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.70)',
                  boxShadow: '0 12px 40px rgba(12,23,24,0.06), 0 2px 8px rgba(12,23,24,0.03), inset 0 1px 0 rgba(255,255,255,0.80)',
                  textAlign: 'left',
                }}
              >
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: 'rgba(0,200,174,0.08)',
                  border: '1px solid rgba(0,200,174,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '14px',
                }}>
                  <CheckCircle2 size={18} style={{ color: '#1F8A8E' }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display), sans-serif',
                  fontSize: '16px',
                  fontWeight: 700,
                  color: '#0C1718',
                  margin: '0 0 8px',
                  letterSpacing: '-0.01em',
                }}>
                  {item.label}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '13.5px',
                  color: 'rgba(12,23,24,0.50)',
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Section 6: Infrastructure — ICON ORBIT ═══ */}
      <section style={{
        padding: '120px 52px 180px',
        background: '#080C14',
        overflow: 'visible',
        position: 'relative',
      }}>
        {/* Bottom fade into CTA gradient */}
        <div aria-hidden="true" style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px',
          background: 'linear-gradient(to bottom, transparent, #0A0E14)',
          zIndex: 3, pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
          {/* Center heading */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ ...SPRING }}
            style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              color: '#ECF0F2',
              textAlign: 'center',
              margin: '0 0 100px',
            }}
          >
            INFRASTRUCTURE
          </motion.h2>

          {/* Orbit — CSS Grid, no absolute positioning headaches */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gridTemplateRows: 'auto auto auto',
            justifyItems: 'center',
            alignItems: 'center',
            gap: '72px 0',
            maxWidth: '1060px',
            margin: '0 auto',
            position: 'relative',
          }}>
            {/* SVG ring behind everything */}
            <svg
              viewBox="0 0 400 400"
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '560px', height: '560px',
                pointerEvents: 'none', zIndex: 0,
              }}
            >
              <circle cx="200" cy="200" r="170" fill="none" stroke="rgba(0,200,174,0.08)" strokeWidth="1" strokeDasharray="8 8" />
              {/* Diamond lines */}
              <line x1="200" y1="30" x2="370" y2="200" stroke="rgba(0,200,174,0.06)" strokeWidth="1" />
              <line x1="370" y1="200" x2="200" y2="370" stroke="rgba(0,200,174,0.06)" strokeWidth="1" />
              <line x1="200" y1="370" x2="30" y2="200" stroke="rgba(0,200,174,0.06)" strokeWidth="1" />
              <line x1="30" y1="200" x2="200" y2="30" stroke="rgba(0,200,174,0.06)" strokeWidth="1" />
              {/* Center dot */}
              <circle cx="200" cy="200" r="6" fill="rgba(0,200,174,0.30)" />
            </svg>

            {/* Row 1: Top node (HMRC CDS API) — spans full width, centered */}
            <div style={{ gridColumn: '1 / -1', position: 'relative', zIndex: 1 }}>
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: 0.1 }}
                style={{ textAlign: 'center', width: '180px', margin: '0 auto' }}
              >
                <div style={{
                  width: '64px', height: '64px', borderRadius: '20px',
                  background: 'rgba(0,0,0,0.50)',
                  backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(0,200,174,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 14px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.30)',
                }}>
                  <Shield size={24} style={{ color: '#00C8AE', filter: 'drop-shadow(0 0 6px rgba(0,200,174,0.4))' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '15px', fontWeight: 700, color: '#ECF0F2', margin: '0 0 6px', letterSpacing: '-0.01em' }}>
                  {infraCards[0].title}
                </h3>
                <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12.5px', color: 'rgba(236,240,242,0.40)', lineHeight: 1.5, margin: 0 }}>
                  {infraCards[0].subtitle}
                </p>
              </motion.div>
            </div>

            {/* Row 2: Left node (REST + SOAP) and Right node (Azure) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: 0.22 }}
              style={{ textAlign: 'center', width: '180px', position: 'relative', zIndex: 1 }}
            >
              <div style={{
                width: '64px', height: '64px', borderRadius: '20px',
                background: 'rgba(0,0,0,0.50)',
                backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(0,200,174,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 14px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.30)',
              }}>
                <Zap size={24} style={{ color: '#00C8AE', filter: 'drop-shadow(0 0 6px rgba(0,200,174,0.4))' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '15px', fontWeight: 700, color: '#ECF0F2', margin: '0 0 6px', letterSpacing: '-0.01em' }}>
                {infraCards[3].title}
              </h3>
              <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12.5px', color: 'rgba(236,240,242,0.40)', lineHeight: 1.5, margin: 0 }}>
                {infraCards[3].subtitle}
              </p>
            </motion.div>

            {/* Middle cell — empty spacer for the ring */}
            <div style={{ width: '180px', height: '200px' }} />

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: 0.34 }}
              style={{ textAlign: 'center', width: '180px', position: 'relative', zIndex: 1 }}
            >
              <div style={{
                width: '64px', height: '64px', borderRadius: '20px',
                background: 'rgba(0,0,0,0.50)',
                backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(0,200,174,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 14px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.30)',
              }}>
                <Cloud size={24} style={{ color: '#00C8AE', filter: 'drop-shadow(0 0 6px rgba(0,200,174,0.4))' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '15px', fontWeight: 700, color: '#ECF0F2', margin: '0 0 6px', letterSpacing: '-0.01em' }}>
                {infraCards[1].title}
              </h3>
              <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12.5px', color: 'rgba(236,240,242,0.40)', lineHeight: 1.5, margin: 0 }}>
                {infraCards[1].subtitle}
              </p>
            </motion.div>

            {/* Row 3: Bottom node (UK GDPR) — spans full width, centered */}
            <div style={{ gridColumn: '1 / -1', position: 'relative', zIndex: 1 }}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: 0.46 }}
                style={{ textAlign: 'center', width: '180px', margin: '0 auto' }}
              >
                <div style={{
                  width: '64px', height: '64px', borderRadius: '20px',
                  background: 'rgba(0,0,0,0.50)',
                  backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(0,200,174,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 14px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.30)',
                }}>
                  <Lock size={24} style={{ color: '#00C8AE', filter: 'drop-shadow(0 0 6px rgba(0,200,174,0.4))' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '15px', fontWeight: 700, color: '#ECF0F2', margin: '0 0 6px', letterSpacing: '-0.01em' }}>
                  {infraCards[2].title}
                </h3>
                <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12.5px', color: 'rgba(236,240,242,0.40)', lineHeight: 1.5, margin: 0 }}>
                  {infraCards[2].subtitle}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Section 7: CTA ═══ */}
      <section style={{
        position: 'relative',
        padding: '120px 52px 160px',
        overflow: 'clip',
        background: 'linear-gradient(180deg, #0A0E14 0%, #0C1018 30%, #080C14 60%, #0A1018 100%)',
      }}>
        {/* Subtle warm glow */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
          width: 600, height: 400,
          background: 'radial-gradient(ellipse, rgba(196,154,46,0.04) 0%, transparent 60%)',
          pointerEvents: 'none', zIndex: 0,
        }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.08 }}
            style={{
              fontFamily: 'var(--font-display), sans-serif',
              fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#ECF0F2',
              margin: '0 0 20px',
            }}
          >
            10 free declarations.<br />
            <span style={{
              background: 'linear-gradient(135deg, #C49A2E 0%, #E8C44A 50%, #C49A2E 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Start today.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.16 }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '16px',
              color: 'rgba(236,240,242,0.55)',
              lineHeight: 1.65,
              margin: '0 0 48px',
            }}
          >
            No credit card required. Submit your first declaration in minutes.
          </motion.p>

          {/* Dark neumorphism CTA — gold style */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.22 }}
          >
            <motion.a
              href="/Login"
              whileHover={{ y: -3, scale: 1.04, boxShadow: '0 16px 48px rgba(196,154,46,0.30), 0 0 24px rgba(196,154,46,0.12)' }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                height: '56px',
                padding: '0 40px',
                borderRadius: '9999px',
                background: 'linear-gradient(145deg, rgba(196,154,46,0.15) 0%, rgba(10,10,8,0.95) 100%)',
                border: '1px solid rgba(196,154,46,0.25)',
                color: '#C49A2E',
                fontFamily: 'var(--font-display), sans-serif',
                fontSize: '15px',
                fontWeight: 700,
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                boxShadow: '8px 8px 24px rgba(0,0,0,0.50), -4px -4px 12px rgba(196,154,46,0.04), inset 0 1px 0 rgba(196,154,46,0.12)',
              }}
            >
              Get started
              <ArrowUpRight size={16} />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
