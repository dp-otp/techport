'use client'

import { motion } from 'framer-motion'
import { Shield, Cloud, Building2, Lock, Archive } from 'lucide-react'

const SPRING = { type: 'spring', stiffness: 55, damping: 17 } as const

const items = [
  { icon: Shield,    label: 'HMRC-Recognised Software Provider' },
  { icon: Cloud,     label: 'Microsoft Azure Infrastructure'    },
  { icon: Building2, label: 'Company #16868193'                 },
  { icon: Lock,      label: 'UK GDPR Compliant'                 },
  { icon: Archive,   label: '7-Year Data Retention'             },
]

export function SocialProofStrip() {
  return (
    <section style={{ padding: '20px 0', background: 'transparent' }} aria-label="Trust indicators">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 72px)' }}>
        <ul style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '48px', listStyle: 'none', margin: 0, padding: 0 }} role="list">
          {items.map(({ icon: Icon, label }, i) => (
            <motion.li key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ ...SPRING, delay: i * 0.07 }}>
              <Icon size={13} style={{ color: '#D4A55A', flexShrink: 0 }} aria-hidden="true" />
              <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12px', fontWeight: 500, color: '#7A94A8', letterSpacing: '0.02em' }}>{label}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
