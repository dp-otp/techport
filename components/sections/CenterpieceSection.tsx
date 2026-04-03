'use client'

import { motion } from 'framer-motion'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }

interface CenterpieceSectionProps {
  glassmorphism?: boolean
  leftText: string
  rightText: string
  dotColor?: string
  backgroundColor?: string
}

export function CenterpieceSection({
  glassmorphism = false,
  leftText,
  rightText,
  dotColor = '#00C8AE',
  backgroundColor = '#070B10',
}: CenterpieceSectionProps) {
  const content = (
    <div style={{
      position: 'relative',
      minHeight: '560px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'clamp(80px, 10vh, 120px) clamp(48px, 6vw, 80px)',
    }}>
      {/* Center — Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ ...SPRING, delay: 0.08 }}
        style={{
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo.png"
          alt="Techport"
          style={{
            width: 'clamp(200px, 25vw, 360px)',
            height: 'auto',
            filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.30))',
          }}
        />
      </motion.div>

      {/* Dashed line — left (from dot to logo) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '32%',
          left: 'clamp(48px, 6vw, 80px)',
          width: 'calc(50% - clamp(100px, 12.5vw, 180px) - clamp(48px, 6vw, 80px))',
          height: '1px',
          borderTop: '1px dashed rgba(236,240,242,0.20)',
          transformOrigin: 'left center',
        }}
      />

      {/* Dashed line — right (from logo to dot) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '32%',
          right: 'clamp(48px, 6vw, 80px)',
          width: 'calc(50% - clamp(100px, 12.5vw, 180px) - clamp(48px, 6vw, 80px))',
          height: '1px',
          borderTop: '1px dashed rgba(236,240,242,0.20)',
          transformOrigin: 'right center',
        }}
      />

      {/* Left text block — top-left with dot */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ ...SPRING, delay: 0.16 }}
        style={{
          position: 'absolute',
          top: '18%',
          left: 'clamp(48px, 6vw, 80px)',
          maxWidth: '340px',
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: dotColor,
            boxShadow: `0 0 8px ${dotColor}`,
            flexShrink: 0,
            marginTop: '7px',
          }} />
          <p style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '14px',
            color: 'rgba(236,240,242,0.60)',
            lineHeight: 1.75,
            margin: 0,
          }}>
            {leftText}
          </p>
        </div>
      </motion.div>

      {/* Right text block — bottom-right with dot */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ ...SPRING, delay: 0.24 }}
        style={{
          position: 'absolute',
          bottom: '18%',
          right: 'clamp(48px, 6vw, 80px)',
          maxWidth: '340px',
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
          flexDirection: 'row-reverse',
          textAlign: 'right',
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: dotColor,
            boxShadow: `0 0 8px ${dotColor}`,
            flexShrink: 0,
            marginTop: '7px',
          }} />
          <p style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '14px',
            color: 'rgba(236,240,242,0.60)',
            lineHeight: 1.75,
            margin: 0,
          }}>
            {rightText}
          </p>
        </div>
      </motion.div>
    </div>
  )

  return (
    <section style={{ background: backgroundColor, position: 'relative', overflow: 'hidden' }}>
      {glassmorphism ? (
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '40px 52px',
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '24px',
            overflow: 'hidden',
            position: 'relative',
          }}>
            {content}
          </div>
        </div>
      ) : (
        content
      )}
    </section>
  )
}
