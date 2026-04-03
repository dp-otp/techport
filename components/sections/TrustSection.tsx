'use client'

import { motion } from 'framer-motion'
import { Shield, Cloud, Building2, Lock, Archive, FileCheck, CheckCircle2 } from 'lucide-react'

const SPRING = { type: 'spring', stiffness: 55, damping: 17 } as const

const trustItems = [
  { icon: Shield,       label: 'HMRC-Recognised Software Provider'  },
  { icon: Cloud,        label: 'Microsoft Azure — UK Region'        },
  { icon: Building2,    label: 'Company #16868193 — England & Wales' },
  { icon: Lock,         label: 'UK GDPR Compliant'                  },
  { icon: Archive,      label: '7-Year Immutable Document Retention' },
  { icon: FileCheck,    label: '256-bit End-to-End Encryption'      },
  { icon: CheckCircle2, label: 'HMRC Software Developer Programme'  },
]

export function TrustSection() {
  return (
    <section
      style={{
        position: 'relative',
        padding: '140px 0',
        overflow: 'hidden',
      }}
      aria-labelledby="trust-heading"
    >
      {/* Animated peach-to-amber gradient base — transitions from the section above */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, #0F1E2E 0%, #162430 12%, #1E3038 24%, #2A3832 36%, #4A4030 48%, #7A5E38 60%, #B8884A 72%, #D4A85C 82%, #E8C880 92%, #C49A2E 100%)',
        backgroundSize: '300% 300%',
        animation: '_trust_flow 16s ease infinite',
      }} />

      {/* Shimmer overlay */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 20% 80%, rgba(196,154,46,0.15) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 20%, rgba(232,200,128,0.12) 0%, transparent 55%)',
        backgroundSize: '200% 200%',
        animation: '_trust_shimmer 10s ease-in-out infinite',
        mixBlendMode: 'soft-light',
      }} />

      <style>{`
        @keyframes _trust_flow {
          0%   { background-position: 100% 0%; }
          50%  { background-position: 0% 100%; }
          100% { background-position: 100% 0%; }
        }
        @keyframes _trust_shimmer {
          0%, 100% { background-position: 0% 0%; }
          50%      { background-position: 100% 100%; }
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 72px)' }}>

        {/* Header — left-aligned editorial */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '48px', marginBottom: '72px' }}>
          <motion.h2
            id="trust-heading"
            style={{
              fontFamily: 'var(--font-display), sans-serif',
              fontSize: 'clamp(40px,5vw,72px)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 0.90,
              color: 'rgba(255,255,255,0.92)',
              maxWidth: '500px',
              textShadow: '0 2px 16px rgba(0,0,0,0.12)',
            }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.08 }}
          >
            Built for
            <br />
            compliance.
          </motion.h2>

          <motion.p
            style={{
              fontFamily: 'var(--font-rounded), sans-serif',
              fontSize: '14px',
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.75,
              maxWidth: '34ch',
              textAlign: 'right',
            }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING, delay: 0.16 }}
          >
            Techport is listed on the HMRC software developer programme.
            Designed around UK customs compliance from the ground up.
          </motion.p>
        </div>

        {/* Trust grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '18px 20px', borderRadius: '16px',
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.12)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: i * 0.04 }}
            >
              <div style={{
                width: '34px', height: '34px', borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(255,255,255,0.10)',
                border: '1px solid rgba(255,255,255,0.15)',
                flexShrink: 0,
              }}>
                <item.icon size={14} style={{ color: 'rgba(255,255,255,0.75)' }} aria-hidden="true" />
              </div>
              <span style={{
                fontFamily: 'var(--font-rounded), sans-serif',
                fontSize: '12.5px', fontWeight: 500,
                color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.35,
              }}>
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
