'use client'

import { motion } from 'framer-motion'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }

export function CTASection() {
  return (
    <section
      style={{
        position: 'relative',
        padding: '80px 0 180px',
        background: '#E0E8EF',
        overflow: 'hidden',
      }}
      aria-labelledby="cta-heading"
    >
      {/* Dotted planet background — same as hero screenshot */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/dotted-planet.png"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-5%',
          width: '110%',
          height: '120%',
          objectFit: 'cover',
          objectPosition: 'center',
          opacity: 0.6,
          pointerEvents: 'none',
        }}
      />

      {/* Top gradient fade from #E0E8EF into the planet texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '40%',
          background: `linear-gradient(to bottom,
            #E0E8EF 0%,
            rgba(224,232,239,0.95) 20%,
            rgba(224,232,239,0.75) 45%,
            rgba(224,232,239,0.40) 70%,
            transparent 100%
          )`,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Subtle warm atmosphere */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(212,165,90,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '640px',
        margin: '0 auto',
        padding: '0 clamp(24px, 5vw, 72px)',
        textAlign: 'center',
      }}>
        {/* Gold accent line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ ...SPRING }}
          style={{
            width: '48px',
            height: '1px',
            background: 'rgba(212,165,90,0.30)',
            margin: '0 auto 32px',
          }}
        />

        <motion.h2
          id="cta-heading"
          style={{
            fontFamily: 'var(--font-brand), sans-serif',
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
            fontWeight: 800,
            letterSpacing: '-0.035em',
            lineHeight: 0.92,
            color: '#0F1E2E',
            marginBottom: '24px',
          }}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.08 }}
        >
          Start declaring<br />today.
        </motion.h2>

        <motion.p
          style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '15px',
            color: 'rgba(15,30,46,0.40)',
            lineHeight: 1.7,
            maxWidth: '34ch',
            margin: '0 auto 44px',
          }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.14 }}
        >
          10 free declarations. No credit card.<br />
          Submit your first in minutes.
        </motion.p>

        <motion.div
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '28px' }}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.20 }}
        >
          <motion.a
            href="/Login"
            whileHover={{ y: -3, boxShadow: '0 14px 40px rgba(15,30,46,0.22)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              height: '48px',
              padding: '0 28px',
              borderRadius: '9999px',
              background: '#0F1E2E',
              color: '#ECF0F2',
              fontFamily: 'var(--font-rounded), sans-serif',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(15,30,46,0.15)',
            }}
          >
            Get started
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 11L11 3M11 3H5M11 3v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>

          <a
            href="/Login"
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '13px',
              color: 'rgba(15,30,46,0.28)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'rgba(15,30,46,0.60)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(15,30,46,0.28)'}
          >
            Sign in →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
