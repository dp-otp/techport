'use client'

import { motion } from 'framer-motion'

const EASE  = [0.22, 1, 0.36, 1] as const
const DELAY = 2.65
const STEP  = 0.13

function fadeUp(i: number) {
  return {
    initial:    { opacity: 0, y: 20, filter: 'blur(6px)' },
    animate:    { opacity: 1, y: 0,  filter: 'blur(0px)' },
    transition: { duration: 0.85, delay: DELAY + STEP * i, ease: EASE },
  }
}

export function HeroText() {
  return (
    <div className="hero-content">

      {/* Badge */}
      <motion.div className="hero-badge glass-grey" {...fadeUp(0)}>
        <span className="hero-badge-dot" />
        <span className="hero-badge-text">
          HMRC&#8209;Recognised&nbsp;&nbsp;·&nbsp;&nbsp;CDS&#8209;Compliant
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1 className="hero-headline" {...fadeUp(1)}>
        Customs declarations,
        <span className="hero-headline-light">automated. Exact.</span>
      </motion.h1>

      {/* Body */}
      <motion.p className="hero-body" {...fadeUp(2)}>
        Upload trade documents and receive fully validated CDS&#8209;compliant
        XML in 60 seconds — every commodity code, every procedure, every time.
      </motion.p>

      {/* CTAs */}
      <motion.div className="hero-actions" {...fadeUp(3)}>
        <motion.a
          href="/auth/signup"
          className="hero-cta-primary"
          whileHover={{ y: -2, scale: 1.015 }}
          whileTap={{ scale: 0.975 }}
          transition={{ duration: 0.18, ease: EASE }}
        >
          Start for free
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M1 6.5h11M7 1.5L12 6.5 7 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.a>

        <motion.a
          href="/how-it-works"
          className="hero-cta-secondary"
          whileHover={{ x: 2 }}
          transition={{ duration: 0.16, ease: EASE }}
        >
          See how it works
        </motion.a>
      </motion.div>

      {/* Stats */}
      <motion.div className="hero-stats glass-grey" {...fadeUp(4)}>
        <div className="hero-stat">
          <span className="hero-stat-value">60s</span>
          <span className="hero-stat-label">Processing</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-value">99.8%</span>
          <span className="hero-stat-label">Accuracy</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-value">CDS</span>
          <span className="hero-stat-label">HMRC&#8209;compliant</span>
        </div>
      </motion.div>

    </div>
  )
}
