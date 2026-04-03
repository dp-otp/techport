'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }

const stats = [
  { value: 2400, suffix: '+',   label: 'Declarations',  subLabel: 'filed to date'       },
  { value: 99,   suffix: '.8%', label: 'Accuracy',      subLabel: 'CDS validation rate' },
  { value: 60,   suffix: 's',   label: 'Processing',    subLabel: 'avg clearance time'  },
  { value: 100,  suffix: '%',   label: 'CDS Compliant', subLabel: 'to spec'             },
]

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / (duration * 1000), 1)
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setCount(Math.floor(ease * target))
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }
    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [active, target, duration])

  return count
}

function StatBlock({ value, suffix, label, subLabel, delay }: {
  value: number; suffix: string; label: string; subLabel: string; delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const count = useCountUp(value, 1.4, inView)

  return (
    <motion.div
      ref={ref}
      style={{
        flex: 1,
        textAlign: 'center',
        padding: '0 20px',
        position: 'relative',
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...SPRING, delay }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '2px', marginBottom: '12px' }}>
        <span
          style={{
            fontFamily: 'var(--font-wordmark), sans-serif',
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            color: '#0F1E2E',
          }}
          aria-label={`${value}${suffix}`}
        >
          {count}
        </span>
        {suffix && (
          <span
            style={{
              fontFamily: 'var(--font-wordmark), sans-serif',
              fontSize: 'clamp(14px, 1.6vw, 20px)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              paddingBottom: '5px',
              color: 'rgba(15,30,46,0.25)',
            }}
            aria-hidden="true"
          >
            {suffix}
          </span>
        )}
      </div>
      <p style={{
        fontFamily: 'var(--font-sans), sans-serif',
        fontSize: '13px', fontWeight: 600,
        color: 'rgba(15,30,46,0.55)', letterSpacing: '0.01em', marginBottom: '2px',
      }}>
        {label}
      </p>
      <p style={{
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '10px', color: 'rgba(15,30,46,0.25)', letterSpacing: '0.06em',
        textTransform: 'uppercase',
      }}>
        {subLabel}
      </p>
    </motion.div>
  )
}

export function StatsSection() {
  return (
    <section style={{
      padding: '80px 0 88px',
      position: 'relative',
      background: '#E0E8EF',
    }} aria-labelledby="stats-heading">

      <h2 className="sr-only" id="stats-heading">Platform statistics</h2>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 52px)', position: 'relative' }}>

        {/* Top gold accent line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ ...SPRING }}
          style={{
            width: '100%',
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(196,154,46,0.25) 20%, rgba(196,154,46,0.25) 80%, transparent)',
            marginBottom: '56px',
            transformOrigin: 'center',
          }}
        />

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-mono), monospace',
            fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(15,30,46,0.25)', marginBottom: '48px',
          }}
        >
          By the numbers
        </motion.p>

        {/* Stats row — clean, light, separated by thin vertical lines */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
        }}>
          {stats.map((stat, i) => (
            <div key={stat.label} style={{ flex: 1, display: 'flex' }}>
              <StatBlock {...stat} delay={i * 0.08} />
              {i < stats.length - 1 && (
                <div style={{
                  width: '1px',
                  alignSelf: 'stretch',
                  background: 'linear-gradient(to bottom, transparent, rgba(15,30,46,0.08) 20%, rgba(15,30,46,0.08) 80%, transparent)',
                  flexShrink: 0,
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Bottom gold accent line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.3 }}
          style={{
            width: '100%',
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(196,154,46,0.25) 20%, rgba(196,154,46,0.25) 80%, transparent)',
            marginTop: '56px',
            transformOrigin: 'center',
          }}
        />
      </div>
    </section>
  )
}
