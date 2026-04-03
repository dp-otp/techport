'use client'

import { motion } from 'framer-motion'
import type { ReactNode, CSSProperties } from 'react'
import { Badge } from '@/components/ui/Badge'

const SPRING = { type: 'spring', stiffness: 40, damping: 22 } as const

type BadgeVariant = 'neon' | 'gold' | 'teal' | 'platinum' | 'live' | 'red'

interface SecondaryHeroProps {
  badge: string
  badgeVariant?: BadgeVariant
  heading: ReactNode
  subtitle: string
  children?: ReactNode
  /** Extra absolute-positioned elements (widgets, decorations) */
  overlay?: ReactNode
  style?: CSSProperties
}

export function SecondaryHero({
  badge,
  badgeVariant = 'teal',
  heading,
  subtitle,
  children,
  overlay,
  style,
}: SecondaryHeroProps) {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 'clamp(120px,14vh,180px) clamp(32px, 6vw, 88px) clamp(60px,8vh,100px)',
        overflow: 'visible',
        background: '#E0E8EF',
        ...style,
      }}
    >
      {/* Background texture — sculptural white lines */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src="/images/sculptural-white.jpg"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          filter: 'contrast(1.06) brightness(0.97) saturate(0.4)',
          pointerEvents: 'none',
        }}
      />

      {/* Frosted overlay — NO backdrop-filter */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(160deg, rgba(224,232,239,0.75) 0%, rgba(214,224,234,0.58) 40%, rgba(204,216,228,0.50) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '900px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.10 }}
          style={{ marginBottom: '20px' }}
        >
          <Badge variant={badgeVariant}>{badge}</Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.18 }}
          style={{
            fontFamily: 'var(--font-brand), sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(44px, 5.5vw, 80px)',
            letterSpacing: '-0.03em',
            lineHeight: 1.0,
            color: '#0F1E2E',
            marginBottom: '20px',
          }}
        >
          {heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.26 }}
          style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: 'clamp(15px, 1.8vw, 17px)',
            color: 'rgba(15,30,46,0.50)',
            lineHeight: 1.72,
            maxWidth: '52ch',
            marginBottom: children ? '36px' : '0',
          }}
        >
          {subtitle}
        </motion.p>

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.34 }}
          >
            {children}
          </motion.div>
        )}
      </div>

      {/* Widget / overlay slots */}
      {overlay}
    </section>
  )
}
