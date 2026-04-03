'use client'

import { motion } from 'framer-motion'
import { FileText, Shield, Globe, Zap, Lock, BarChart3, ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }

const GLASS: CSSProperties = {
  background: 'linear-gradient(160deg, rgba(195,208,222,0.55) 0%, rgba(185,200,218,0.45) 30%, rgba(175,195,212,0.40) 60%, rgba(180,200,215,0.48) 100%)',
  backdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
  WebkitBackdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
  border: '1px solid rgba(255,255,255,0.50)',
  boxShadow: '8px 8px 28px rgba(112,150,182,0.18), -4px -4px 16px rgba(255,255,255,0.50), 0 1.5px 0 rgba(255,255,255,0.85) inset, 0 -1px 4px rgba(140,165,185,0.10) inset',
}

const features = [
  { icon: FileText, title: 'CDS XML Generation', desc: 'WCO Data Model v3.6 compliant declarations built automatically from your documents.' },
  { icon: Shield, title: 'EORI Validation', desc: 'Real-time verification against HMRC registries. Invalid numbers caught before submission.' },
  { icon: Globe, title: 'All Trade Lanes', desc: 'Dover to Felixstowe, air to road — every port, every mode, every commodity class.' },
  { icon: Zap, title: 'Legislative Monitoring', desc: 'BTOM, CBAM, UK Global Tariff changes tracked continuously. Stay compliant as rules evolve.' },
  { icon: Lock, title: '7-Year Audit Trail', desc: 'Immutable logs for every action, every change, every access. Full HMRC compliance.' },
  { icon: BarChart3, title: 'CPC Code Mapping', desc: 'All procedure code series — 10, 11, 40, 42, 51, 71. Automatic assignment, zero guesswork.' },
]

export function DarkShowcase() {
  return (
    <section style={{
      position: 'relative',
      overflow: 'hidden',
      padding: '120px 0 140px',
    }}>

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto', padding: '0 clamp(24px, 5vw, 72px)' }}>

        {/* Editorial header — 2 col */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'end',
          marginBottom: 72,
          paddingBottom: 40,
          borderBottom: '1px solid rgba(196,154,46,0.10)',
        }}>
          <motion.h2
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.0,
              color: '#F0EDE8',
              margin: 0,
              textTransform: 'uppercase',
            }}
          >
            Platform<br />capabilities.<span style={{ color: '#C49A2E' }}>*</span>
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
            One purpose — turning your trade documents into HMRC-accepted customs declarations in under 60 seconds.
          </motion.p>
        </div>

        {/* 3x2 glassmorphism card grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
        }}>
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 44, scale: 0.97, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              whileHover={{ y: -6, boxShadow: '16px 28px 64px rgba(0,0,0,0.55), -4px -4px 24px rgba(255,255,255,0.08), inset 0 1.5px 0 rgba(255,255,255,0.90)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ ...SPRING, delay: i * 0.08 }}
              style={{
                borderRadius: 20,
                padding: '36px 32px',
                transformPerspective: 900,
                cursor: 'default',
                ...GLASS,
              }}
            >
              <div style={{
                width: 42, height: 42, borderRadius: 12,
                background: 'rgba(196,154,46,0.08)',
                border: '1px solid rgba(196,154,46,0.20)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
              }}>
                <feat.icon size={20} style={{ color: '#C49A2E' }} />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-brand), sans-serif',
                fontSize: 18, fontWeight: 700,
                letterSpacing: '-0.02em', lineHeight: 1.15,
                color: '#0F1E2E', marginBottom: 10,
              }}>
                {feat.title}
              </h3>
              <p style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: 14, color: '#3D5470',
                lineHeight: 1.65, margin: 0,
              }}>
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.3 }}
          style={{
            marginTop: 56,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 28,
            borderTop: '1px solid rgba(196,154,46,0.10)',
          }}
        >
          <div style={{ display: 'flex', gap: 40 }}>
            {[
              { val: '60s', label: 'Avg. clearance' },
              { val: '99.8%', label: 'Accuracy rate' },
              { val: '15', label: 'Compliance checks' },
              { val: '100%', label: 'CDS coverage' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontFamily: 'var(--font-wordmark), sans-serif', fontSize: 22, fontWeight: 700, color: '#C49A2E', letterSpacing: '-0.02em' }}>{s.val}</span>
                <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 10, color: 'rgba(240,237,232,0.30)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</span>
              </div>
            ))}
          </div>
          <a href="/Login" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: 'var(--font-sans), sans-serif', fontSize: 13, fontWeight: 600,
            color: '#C49A2E', textDecoration: 'none',
          }}>
            Explore platform <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
