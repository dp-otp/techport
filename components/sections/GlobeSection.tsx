'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }

const pills = [
  { label: 'HMRC Recognised',       dot: '#C49A2E', dotGlow: 'rgba(196,154,46,0.55)'  },
  { label: 'CDS Compliant',         dot: '#00C8AE', dotGlow: 'rgba(0,200,174,0.50)'   },
  { label: '10 Free Declarations',  dot: 'rgba(240,237,232,0.35)', dotGlow: 'transparent' },
]

export function GlobeSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgX = useTransform(scrollYProgress, [0, 1], [-28, 28])

  return (
    <section ref={ref} style={{
      position: 'relative',
      overflow: 'hidden',
      minHeight: '360px',
      display: 'flex',
      alignItems: 'stretch',
    }} aria-labelledby="globe-heading">

      {/* Left — globe image */}
      <div style={{ position: 'relative', flex: '0 0 60%', overflow: 'hidden', minHeight: '280px' }}>
        <motion.img src="/images/warehouse-global.jpg" alt="Global logistics network"
          style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            width: '100%', height: '82%',
            objectFit: 'cover', objectPosition: 'center top',
            filter: 'brightness(0.85) contrast(1.05)',
            x: imgX,
          }}
        />
        {/* Right fade into dark */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(to right, transparent 30%, rgba(6,14,18,0.80) 75%, rgba(6,14,18,0.95) 100%)',
        }} />
        {/* Bottom fade */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(to top, rgba(6,14,18,0.90) 0%, transparent 25%)',
        }} />
        {/* Top fade */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(to bottom, rgba(6,14,18,0.60) 0%, transparent 20%)',
        }} />
      </div>

      {/* Right — content */}
      <div style={{
        flex: '0 0 50%', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: 'clamp(48px,6vw,88px) clamp(24px,5vw,72px) clamp(48px,6vw,88px) clamp(20px,4vw,56px)',
        position: 'relative', zIndex: 10,
      }}>
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...SPRING }} style={{ marginBottom: '24px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            padding: '5px 14px', borderRadius: '9999px',
            background: 'rgba(196,154,46,0.08)', border: '1px solid rgba(196,154,46,0.20)',
          }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#C49A2E', boxShadow: '0 0 6px rgba(196,154,46,0.55)', display: 'inline-block', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.45)' }}>
              UK Trade · Global Reach
            </span>
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2 id="globe-heading"
          style={{
            fontFamily: 'var(--font-brand), sans-serif',
            fontSize: 'clamp(38px,4.5vw,64px)', fontWeight: 800,
            letterSpacing: '-0.032em', lineHeight: 0.94,
            color: '#F0EDE8', marginBottom: '24px',
          }}
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...SPRING, delay: 0.08 }}
        >
          All trade lanes.<br />
          <span style={{ color: '#C49A2E' }}>All commodity classes.</span>
        </motion.h2>

        {/* Body */}
        <motion.p style={{
          fontFamily: 'var(--font-sans), sans-serif', fontSize: '16px',
          color: 'rgba(240,237,232,0.50)', lineHeight: 1.78,
          maxWidth: '44ch', marginBottom: '36px',
        }}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...SPRING, delay: 0.14 }}
        >
          From Dover to Felixstowe, air freight to road haulage — Techport generates CDS declarations
          across all trade lanes and commodity classes recognised by HMRC. Full procedure code
          coverage as standard.
        </motion.p>

        {/* Pills */}
        <motion.div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...SPRING, delay: 0.20 }}
        >
          {pills.map((pill, i) => (
            <motion.span key={pill.label}
              initial={{ opacity: 0, scale: 0.93 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ ...SPRING, delay: 0.22 + i * 0.06 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '7px 16px', borderRadius: '9999px',
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                fontFamily: 'var(--font-sans), sans-serif', fontSize: '12.5px',
                color: 'rgba(240,237,232,0.50)', letterSpacing: '0.01em',
              }}
            >
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: pill.dot, boxShadow: `0 0 6px ${pill.dotGlow}`, flexShrink: 0, display: 'inline-block' }} />
              {pill.label}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.28 }}
        >
          <a href="/Login" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', fontWeight: 600,
            color: '#C49A2E', textDecoration: 'none',
            borderBottom: '1px solid rgba(196,154,46,0.30)', paddingBottom: '4px',
            transition: 'border-color 0.2s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#C49A2E'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(196,154,46,0.30)'}
          >
            Start free trial <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
