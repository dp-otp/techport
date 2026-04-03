'use client'

import { motion } from 'framer-motion'

const NAV_LINKS = [
  { href: '/features',   label: 'Features'   },
  { href: '/platform',   label: 'Platform'   },
  { href: '/compliance', label: 'Compliance' },
  { href: '/pricing',    label: 'Pricing'    },
]

export function Navbar() {

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50 }} role="banner">
      {/* Full-width liquid grey iridescent bubble — IS the navbar */}
      <div
        style={{
          margin: '12px clamp(12px, 3vw, 32px) 0',
          height: '54px',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '24px',
          paddingRight: '24px',
          borderRadius: '9999px',
          background:
            'linear-gradient(135deg, rgba(200,210,220,0.52) 0%, rgba(195,205,218,0.42) 20%, rgba(212,198,222,0.38) 45%, rgba(192,218,212,0.40) 70%, rgba(200,210,220,0.48) 100%)',
          backdropFilter: 'blur(36px) saturate(200%) brightness(1.08)',
          WebkitBackdropFilter: 'blur(36px) saturate(200%) brightness(1.08)',
          border: '1px solid rgba(255,255,255,0.40)',
          boxShadow:
            '0 1.5px 0 rgba(255,255,255,0.90) inset, ' +
            '0 -1px 4px rgba(160,145,185,0.10) inset, ' +
            '0 6px 28px rgba(112,150,182,0.18), ' +
            '0 0 0 0.5px rgba(255,255,255,0.35), ' +
            '0 12px 44px rgba(0,0,0,0.06)',
          transition: 'box-shadow 0.4s ease',
        }}
      >

        {/* Logo + wordmark */}
        <motion.a
          href="/"
          aria-label="Techport Tech — home"
          style={{ display: 'flex', alignItems: 'center', flexShrink: 0, textDecoration: 'none' }}
          whileHover="hovered"
        >
          <motion.img
            src="/images/logo.png"
            alt=""
            style={{ height: '30px', width: 'auto', display: 'block' }}
            variants={{ hovered: { rotate: 360 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginLeft: '10px' }}>
            <span style={{
              fontFamily: 'var(--font-wordmark), sans-serif',
              fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.10em',
              color: 'rgba(15,30,46,0.82)', lineHeight: 1,
            }}>
              TECHPORT
            </span>
            <span style={{
              fontFamily: 'var(--font-rounded), sans-serif',
              fontSize: '8px', fontWeight: 500, letterSpacing: '0.14em',
              color: 'rgba(15,30,46,0.35)', lineHeight: 1, textTransform: 'uppercase',
            }}>
              customs declarations
            </span>
          </span>
        </motion.a>

        {/* Nav links — float inside the bubble */}
        <nav
          aria-label="Main navigation"
          style={{
            marginLeft: 'auto',
            marginRight: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              style={{
                fontFamily: 'var(--font-rounded), sans-serif',
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '0.01em',
                color: 'rgba(15,30,46,0.45)',
                textDecoration: 'none',
                padding: '6px 14px',
                borderRadius: '9999px',
                transition: 'color 0.18s ease, background 0.18s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'rgba(15,30,46,0.82)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.40)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'rgba(15,30,46,0.45)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Get Started — text only */}
        <a
          href="/Login"
          style={{
            fontFamily: 'var(--font-rounded), sans-serif',
            fontStyle: 'normal',
            fontSize: '14px',
            fontWeight: 700,
            letterSpacing: '0.01em',
            color: 'rgba(15,30,46,0.82)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            height: '100%',
            paddingBottom: '2px',
            borderBottom: '1.5px solid transparent',
            transition: 'border-color 0.25s ease, color 0.25s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(15,30,46,0.40)'
            e.currentTarget.style.color = 'rgba(15,30,46,0.82)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'transparent'
            e.currentTarget.style.color = 'rgba(15,30,46,0.55)'
          }}
        >
          Get started
        </a>
      </div>
    </header>
  )
}
