'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FileStack, Shield, Grid3x3, Zap, Code2, ClipboardList } from 'lucide-react'
import type { CSSProperties } from 'react'

const SPRING = { type: 'spring', stiffness: 40, damping: 22 } as const

const GLASS: CSSProperties = {
  background: 'linear-gradient(148deg, rgba(255,255,255,0.87) 0%, rgba(214,232,248,0.62) 52%, rgba(186,214,236,0.34) 100%)',
  backdropFilter: 'blur(32px) saturate(160%) brightness(1.05)',
  WebkitBackdropFilter: 'blur(32px) saturate(160%) brightness(1.05)',
  borderTop: '1.5px solid rgba(255,255,255,0.98)',
  borderLeft: '1px solid rgba(255,255,255,0.87)',
  borderRight: '1px solid rgba(158,198,226,0.28)',
  borderBottom: '1px solid rgba(138,182,216,0.19)',
  boxShadow: '16px 20px 48px rgba(112,150,182,0.32), -12px -12px 32px rgba(255,255,255,0.98), inset 0 1.5px 0 rgba(255,255,255,1)',
}

const features = [
  { icon: FileStack, color: '#D4A55A', title: 'Automated Document Ingestion', description: 'Drag-and-drop commercial invoices, packing lists, bills of lading, and transport documents. Our AI extracts every relevant field with deterministic accuracy — ready for the 47-point compliance audit.' },
  { icon: Shield, color: '#1E7A8F', title: 'EORI Validation', description: 'Real-time Economic Operator Registration and Identification number verification against HMRC registries. Invalid EORIs are flagged before submission.' },
  { icon: Grid3x3, color: '#3D5470', title: 'CPC Code Mapping', description: '10, 11, 40, and 71-series customs procedure codes mapped automatically from document context. No manual selection required.' },
  { icon: Zap, color: '#1E7A8F', title: 'Live Legislative Monitoring', description: 'Continuous HMRC tariff updates, BTOM changes, and CBAM compliance checks integrated in real-time. Your declarations are always current.' },
  { icon: Code2, color: '#D4A55A', title: 'CDS XML Generation', description: 'CDS-compliant XML declarations built to HMRC specification, validated against the WCO Data Model before every submission.' },
  { icon: ClipboardList, color: '#3D5470', title: 'Full Audit Trail', description: '7-year immutable document and decision history for HMRC enquiry readiness. Extractions, validations, and submissions — all logged.' },
]

export function FeatureGrid() {
  const [active, setActive] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 400, damping: 40 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 400, damping: 40 })

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  function onMouseLeave() { mouseX.set(0); mouseY.set(0) }

  return (
    <section style={{ position: 'relative', background: '#E0E8EF', padding: '160px 0', overflow: 'hidden' }} aria-labelledby="features-heading">
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '44%', overflow: 'hidden', pointerEvents: 'none' }}>
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ ...SPRING, delay: 0.2 }} style={{ position: 'absolute', inset: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sculptural-lines.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', filter: 'contrast(1.14) brightness(0.86) saturate(0.06)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 18%, rgba(224,232,239,0.65) 58%, #E0E8EF 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #E0E8EF 0%, transparent 16%, transparent 84%, #E0E8EF 100%)' }} />
        </motion.div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 72px)', position: 'relative', zIndex: 10 }}>
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, x: 36, scale: 0.97 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ ...SPRING, delay: 0.12 }}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{ marginLeft: 'auto', width: '58%', borderRadius: '24px', padding: '52px', position: 'relative', transformPerspective: 1200, rotateX, rotateY, ...GLASS }}
        >
          <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#7A94A8', marginBottom: '16px' }}>What we do</p>
          <h2 id="features-heading" style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: 'clamp(40px,4.5vw,64px)', fontWeight: 800, letterSpacing: '-0.032em', lineHeight: 0.94, color: '#0F1E2E', marginBottom: '20px' }}>
            Full workflow.<br />Full coverage.
          </h2>
          <p style={{ fontFamily: 'var(--font-serif), Georgia, serif', fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(22px,2.5vw,32px)', color: '#3D5470', lineHeight: 1.35, marginBottom: '32px' }}>
            Customs declarations, done right.
          </p>
          <div style={{ height: '1px', background: 'rgba(140,182,215,0.22)', marginBottom: '8px' }} />
          {features.map((feature, i) => (
            <button key={feature.title} onClick={() => setActive(i)} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '16px 0 16px 18px', width: '100%', borderLeft: `2px solid ${active === i ? '#1E7A8F' : 'transparent'}`, borderTop: 'none', borderRight: 'none', borderBottom: i < features.length - 1 ? '1px solid rgba(140,182,215,0.16)' : 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'border-left-color 0.18s ease' }} aria-pressed={active === i}>
              <div style={{ width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0, marginTop: '1px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: active === i ? 'rgba(30,122,143,0.10)' : 'rgba(61,84,112,0.07)', transition: 'background 0.18s ease' }}>
                <feature.icon size={13} style={{ color: active === i ? '#1E7A8F' : '#7A94A8', filter: active === i ? 'drop-shadow(0 0 4px rgba(30,122,143,0.35))' : 'none', transition: 'color 0.18s ease, filter 0.18s ease' }} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13.5px', fontWeight: active === i ? 600 : 400, color: active === i ? '#0F1E2E' : '#3D5470', marginBottom: active === i ? '8px' : 0, transition: 'color 0.18s ease, font-weight 0.18s ease', lineHeight: 1.3 }}>{feature.title}</p>
                <AnimatePresence>
                  {active === i && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22, ease: 'easeOut' }} style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: '#7A94A8', lineHeight: 1.68, overflow: 'hidden', margin: 0 }}>
                      {feature.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
