'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SPRING_ENTER = { type: 'spring', stiffness: 80,  damping: 18 } as const

const FIELDS = [
  { label: 'Commodity', value: '8471 30 0000'  },
  { label: 'Procedure', value: '40 00'          },
  { label: 'Declarant', value: 'GB123456789000' },
  { label: 'Origin',    value: 'China  ·  CN'   },
  { label: 'Value',     value: '£ 24,850.00'    },
]

type Stage = 'waiting' | 'processing' | 'validated'

export function HeroCard() {
  const [stage,         setStage]         = useState<Stage>('waiting')
  const [visibleFields, setVisibleFields] = useState(0)
  // CSS-driven progress — no per-frame React state updates
  const [fillActive,    setFillActive]    = useState(false)

  const runIntro = useCallback(() => {
    setStage('processing')
    setFillActive(false)

    // Stagger fields — gentle 240ms cadence
    FIELDS.forEach((_, i) => {
      setTimeout(() => setVisibleFields(i + 1), 80 + i * 240)
    })

    // Double rAF ensures browser paints the 0%-width bar before transition starts
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setFillActive(true))
    )
  }, [])

  useEffect(() => {
    const t = setTimeout(runIntro, 2200)
    return () => clearTimeout(t)
  }, [runIntro])

  // Called by CSS onTransitionEnd on the fill bar
  const handleBarDone = useCallback(() => {
    setTimeout(() => setStage('validated'), 200)
  }, [])

  return (
    <motion.div
      className="hero-card-stage"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0  }}
      transition={{ ...SPRING_ENTER, delay: 0.95 }}
    >
      <div className="hero-card-wrap">

        {/* Floating XML mini-card */}
        <motion.div
          className="hero-mini-card"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5.5, ease: [0.45,0,0.55,1], repeat: Infinity }}
        >
          <div className="hero-mini-card-icon">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M7.5 1v9M3.5 6l4 4 4-4M2 13h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div className="hero-mini-card-title">XML Ready</div>
            <div className="hero-mini-card-sub">declaration.xml · 2.4 kb</div>
          </div>
        </motion.div>

        {/* Main card */}
        <div className="hero-card">

          <div className="hero-card-tags">
            {['CDS', 'HMRC', 'EORI'].map(tag => (
              <span key={tag} className="hero-card-tag">{tag}</span>
            ))}
          </div>

          <div className="hero-card-title">Declaration preview</div>
          <div className="hero-card-sub">CDS import · Entry summary</div>

          {/* Fields — fade + tiny rise, no lateral slide */}
          <div className="hero-card-fields">
            {FIELDS.map((f, i) => (
              <AnimatePresence key={f.label}>
                {visibleFields > i && (
                  <motion.div
                    className="hero-card-field"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  >
                    <span className="hero-card-field-label">{f.label}</span>
                    <span className="hero-card-field-value">{f.value}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </div>

          {/* Footer — crossfade between progress and validated */}
          <div className="hero-card-footer">
            <AnimatePresence mode="sync">
              {stage === 'validated' ? (
                <motion.div
                  key="validated"
                  className="hero-card-status"
                  initial={{ opacity: 0, y: 5  }}
                  animate={{ opacity: 1, y: 0  }}
                  exit={{    opacity: 0, y: -5 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                >
                  <span className="hero-card-status-dot" />
                  Validated in 58s
                </motion.div>
              ) : (
                <motion.div
                  key="progress"
                  className="hero-card-progress-wrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: stage === 'processing' ? 1 : 0.35 }}
                  exit={{    opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 22 }}
                >
                  <div className="hero-card-progress-bar">
                    {/* Width driven by CSS transition — zero React re-renders */}
                    <div
                      className="hero-card-progress-fill"
                      style={{
                        width:      fillActive ? '100%' : '0%',
                        transition: fillActive
                          ? 'width 2.6s cubic-bezier(0.22, 1, 0.36, 1)'
                          : 'none',
                      }}
                      onTransitionEnd={handleBarDone}
                    />
                  </div>
                  <span className="hero-card-progress-label">
                    {stage === 'processing' ? 'Processing…' : 'Awaiting upload'}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </motion.div>
  )
}
