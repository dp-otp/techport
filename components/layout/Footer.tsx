'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const SPRING = { type: 'spring', stiffness: 40, damping: 22 } as const

const platformLinks = [
  { href: '/features', label: 'Features' },
  { href: '/platform', label: 'Platform' },
  { href: '/pricing', label: 'Pricing' },
]

const companyLinks = [
  { href: '/compliance', label: 'Compliance' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
]

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <a
        href={href}
        style={{
          fontFamily: 'var(--font-sans), sans-serif',
          fontSize: '13px',
          color: 'rgba(236,240,242,0.40)',
          textDecoration: 'none',
          transition: 'color 0.2s ease',
          display: 'block',
          padding: '3px 0',
        }}
        onMouseEnter={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.70)' }}
        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.40)' }}
      >
        {label}
      </a>
    </li>
  )
}

export function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="Site footer"
    >
      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/navy-gold-geometric.jpg"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', pointerEvents: 'none', zIndex: 0,
        }}
      />
      {/* Glassmorphism overlay */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, rgba(12,16,20,0.88) 0%, rgba(8,12,18,0.92) 50%, rgba(12,16,22,0.90) 100%)',
        backdropFilter: 'blur(32px) saturate(150%)',
        WebkitBackdropFilter: 'blur(32px) saturate(150%)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '80px clamp(24px,5vw,72px) 40px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr',
          gap: 'clamp(32px,4vw,64px)',
        }}>

          {/* Column 1 — Brand */}
          <div>
            <div style={{ marginBottom: '6px' }}>
              <span style={{
                fontFamily: 'var(--font-wordmark), sans-serif',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: 'rgba(236,240,242,0.80)',
                lineHeight: 1,
              }}>
                TECHPORT
              </span>
            </div>
            <span style={{
              fontFamily: 'var(--font-rounded), sans-serif',
              fontSize: '8px',
              fontWeight: 500,
              letterSpacing: '0.14em',
              color: 'rgba(236,240,242,0.25)',
              textTransform: 'uppercase',
            }}>
              customs declarations
            </span>

            <div style={{
              height: '1px',
              background: 'rgba(236,240,242,0.06)',
              margin: '24px 0',
            }} />

            <address style={{
              fontStyle: 'normal',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}>
              <p style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                color: 'rgba(236,240,242,0.45)',
                margin: 0,
                fontWeight: 500,
              }}>
                Techport Technologies Ltd
              </p>
              <p style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                color: 'rgba(236,240,242,0.30)',
                margin: 0,
              }}>
                Tower 42, 25 Old Broad St
              </p>
              <p style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                color: 'rgba(236,240,242,0.30)',
                margin: 0,
              }}>
                London, EC2N 1HN
              </p>
              <div style={{ height: '8px' }} />
              <a
                href="tel:+442081910609"
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '13px',
                  color: 'rgba(236,240,242,0.35)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.65)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.35)' }}
              >
                +44 208 191 0609
              </a>
              <a
                href="mailto:info@techport.uk"
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '13px',
                  color: 'rgba(236,240,242,0.35)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.65)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.35)' }}
              >
                info@techport.uk
              </a>
            </address>
          </div>

          {/* Column 2 — Platform */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(236,240,242,0.22)',
              marginBottom: '20px',
            }}>
              Platform
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {platformLinks.map(link => (
                <FooterLink key={link.href} {...link} />
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(236,240,242,0.22)',
              marginBottom: '20px',
            }}>
              Company
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {companyLinks.map(link => (
                <FooterLink key={link.href} {...link} />
              ))}
            </ul>
          </div>

          {/* Column 4 — Get Started */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-brand), sans-serif',
              fontSize: '18px',
              fontWeight: 700,
              color: '#ECF0F2',
              marginBottom: '12px',
              letterSpacing: '-0.01em',
            }}>
              Ready to automate?
            </h3>
            <p style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '13px',
              color: 'rgba(236,240,242,0.40)',
              lineHeight: 1.65,
              marginBottom: '24px',
            }}>
              10 free declarations. No credit card. Submit your first in under 5 minutes.
            </p>
            <motion.a
              href="tel:+442081910609"
              whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(196,154,46,0.30)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                height: '42px',
                padding: '0 22px',
                borderRadius: '9999px',
                background: 'linear-gradient(145deg, rgba(196,154,46,0.15) 0%, rgba(10,10,8,0.95) 100%)',
                border: '1px solid rgba(196,154,46,0.25)',
                color: '#C49A2E',
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 4px 16px rgba(196,154,46,0.20)',
              }}
            >
              Get in Touch
              <ArrowRight size={13} />
            </motion.a>
            <div style={{ marginTop: '14px' }}>
              <a
                href="/Login"
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '12px',
                  color: 'rgba(236,240,242,0.30)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.55)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.30)' }}
              >
                Sign in →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid rgba(236,240,242,0.06)',
        padding: '24px clamp(24px,5vw,72px)',
        maxWidth: '1280px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <p style={{
          fontFamily: 'var(--font-sans), sans-serif',
          fontSize: '12px',
          color: 'rgba(236,240,242,0.20)',
          margin: 0,
        }}>
          © 2026 Techport Technologies Ltd. Company #16868193. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          {[
            { href: '/terms', label: 'Terms' },
            { href: '/privacy', label: 'Privacy' },
          ].map(link => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '12px',
                color: 'rgba(236,240,242,0.20)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.45)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(236,240,242,0.20)' }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
