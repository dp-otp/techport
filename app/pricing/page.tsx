'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ChevronDown } from 'lucide-react'
import type { CSSProperties } from 'react'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }

/* Premium neu-glassmorphism — matching homepage FeatureGrid */
const GLASS: CSSProperties = {
  background: 'linear-gradient(148deg, rgba(255,255,255,0.18) 0%, rgba(214,232,248,0.10) 52%, rgba(186,214,236,0.06) 100%)',
  backdropFilter: 'blur(32px) saturate(160%)',
  WebkitBackdropFilter: 'blur(32px) saturate(160%)',
  borderTop: '1.5px solid rgba(255,255,255,0.25)',
  borderLeft: '1px solid rgba(255,255,255,0.18)',
  borderRight: '1px solid rgba(158,198,226,0.08)',
  borderBottom: '1px solid rgba(138,182,216,0.06)',
  boxShadow: '12px 16px 40px rgba(0,0,0,0.20), -8px -8px 24px rgba(255,255,255,0.05), inset 0 1.5px 0 rgba(255,255,255,0.20)',
}

const faqs = [
  { q: 'How does the free trial work?', a: 'Upload up to 10 declarations at no charge. All features included. No credit card.' },
  { q: 'What happens after 10?', a: 'Contact us for a custom plan based on your volume and requirements.' },
  { q: 'Is there an API?', a: 'REST and SOAP APIs for TMS, WMS, and ERP integration. Full docs provided.' },
  { q: 'Can I cancel anytime?', a: 'Yes. 30-day notice for paid plans.' },
  { q: 'How is pricing determined?', a: 'Based on volume, complexity, and support level.' },
]

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <main style={{ minHeight: '100vh', position: 'relative' }}>

      {/* Full-page background — silk waves */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/silk-waves.jpg"
        alt=""
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center bottom',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Warm tint overlay */}
      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0,
        background: 'linear-gradient(180deg, rgba(22,20,18,0.35) 0%, rgba(22,20,18,0.20) 40%, rgba(22,20,18,0.40) 100%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Content layer */}
      <div style={{ position: 'relative', zIndex: 10 }}>

        {/* ═══ Hero ═══ */}
        <section style={{
          padding: '200px 52px 48px',
          textAlign: 'center',
        }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
            style={{
              fontFamily: 'var(--font-serif), serif',
              fontSize: 'clamp(14px, 1.5vw, 17px)',
              fontStyle: 'italic',
              fontWeight: 400,
              color: 'rgba(240,237,232,0.40)',
              marginBottom: 20,
              letterSpacing: '0.01em',
            }}
          >
            Plans & pricing
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.06 }}
            style={{
              fontFamily: 'var(--font-serif), serif',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              letterSpacing: '-0.02em',
              lineHeight: 0.95,
              color: '#F0EDE8',
              margin: '0 0 20px',
            }}
          >
            Pricing.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.12 }}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 16,
              color: 'rgba(240,237,232,0.45)',
              lineHeight: 1.6,
              maxWidth: '36ch',
              margin: '0 auto',
            }}
          >
            10 free declarations. No credit card.<br />Custom plans for every scale.
          </motion.p>
        </section>

        {/* ═══ Pricing Cards — Neu-glassmorphism ═══ */}
        <section style={{
          padding: '40px 52px 80px',
          maxWidth: 1100,
          margin: '0 auto',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
            alignItems: 'start',
          }}>

            {/* Free */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ ...SPRING, delay: 0.08 }}
              style={{ ...GLASS, borderRadius: 24, padding: '44px 36px', transformPerspective: 900 }}
            >
              <p style={{ fontFamily: 'var(--font-serif), serif', fontSize: 13, fontStyle: 'italic', color: 'rgba(240,237,232,0.40)', marginBottom: 20 }}>Free tier</p>
              <p style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: 52, fontWeight: 800, color: '#F0EDE8', letterSpacing: '-0.04em', lineHeight: 1, margin: '0 0 4px' }}>£0</p>
              <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 14, color: 'rgba(240,237,232,0.35)', marginBottom: 28 }}>10 declarations</p>

              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 24 }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginBottom: 32 }}>
                {['CDS XML generation', 'EORI validation', 'CPC code mapping', '15-point compliance', 'HMRC submission', 'Email support'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={14} style={{ color: 'rgba(240,237,232,0.22)', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 13, color: 'rgba(240,237,232,0.55)' }}>{f}</span>
                  </div>
                ))}
              </div>

              <a href="/Login" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: 48, width: '100%', borderRadius: 14,
                border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.08)',
                color: '#F0EDE8', fontFamily: 'var(--font-sans), sans-serif', fontSize: 13, fontWeight: 600,
                textDecoration: 'none', letterSpacing: '0.03em', textTransform: 'uppercase',
              }}>
                Start free
              </a>
            </motion.div>

            {/* Professional — elevated */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotateX: -8 }}
              animate={{ opacity: 1, y: -12, rotateX: 0 }}
              transition={{ ...SPRING, delay: 0.14 }}
              style={{
                ...GLASS,
                borderRadius: 24,
                padding: '44px 36px',
                transformPerspective: 900,
                boxShadow: '16px 24px 56px rgba(112,150,182,0.30), -10px -10px 28px rgba(255,255,255,0.95), inset 0 1.5px 0 rgba(255,255,255,1), 0 0 0 1px rgba(196,154,46,0.12)',
                position: 'relative',
              }}
            >
              <span style={{
                position: 'absolute', top: -11, right: 28,
                fontFamily: 'var(--font-mono), monospace', fontSize: 9, fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                padding: '4px 14px', borderRadius: 9999,
                background: 'rgba(196,154,46,0.12)', border: '1px solid rgba(196,154,46,0.22)',
                color: '#C49A2E',
              }}>
                Popular
              </span>

              <p style={{ fontFamily: 'var(--font-serif), serif', fontSize: 13, fontStyle: 'italic', color: '#C49A2E', marginBottom: 20 }}>Professional</p>
              <p style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: 40, fontWeight: 800, color: '#F0EDE8', letterSpacing: '-0.03em', lineHeight: 1, margin: '0 0 4px' }}>Custom</p>
              <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 14, color: 'rgba(240,237,232,0.35)', marginBottom: 28 }}>Unlimited declarations</p>

              <div style={{ height: 1, background: 'rgba(196,154,46,0.12)', marginBottom: 24 }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginBottom: 32 }}>
                {['Everything in Free', 'Priority support', 'API access', 'Dedicated account manager', 'Custom integrations', 'Full 7-year audit', 'All document types', 'Legislative monitoring'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={14} style={{ color: 'rgba(196,154,46,0.40)', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 13, color: 'rgba(15,30,46,0.55)' }}>{f}</span>
                  </div>
                ))}
              </div>

              <a href="tel:+442081910609" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: 48, width: '100%', borderRadius: 14,
                background: '#0F1E2E', border: 'none',
                color: '#ECF0F2', fontFamily: 'var(--font-sans), sans-serif', fontSize: 13, fontWeight: 600,
                textDecoration: 'none', letterSpacing: '0.03em', textTransform: 'uppercase',
                boxShadow: '0 4px 16px rgba(15,30,46,0.18)',
              }}>
                Get in touch
              </a>
            </motion.div>

            {/* Enterprise */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ ...SPRING, delay: 0.20 }}
              style={{ ...GLASS, borderRadius: 24, padding: '44px 36px', transformPerspective: 900 }}
            >
              <p style={{ fontFamily: 'var(--font-serif), serif', fontSize: 13, fontStyle: 'italic', color: 'rgba(240,237,232,0.40)', marginBottom: 20 }}>Enterprise</p>
              <p style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: 40, fontWeight: 800, color: 'rgba(240,237,232,0.40)', letterSpacing: '-0.03em', lineHeight: 1, margin: '0 0 4px' }}>Let's talk</p>
              <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 14, color: 'rgba(240,237,232,0.35)', marginBottom: 28 }}>Volume + white-label</p>

              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 24 }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginBottom: 32 }}>
                {['Everything in Professional', 'SLA guarantee', 'White-label option', 'Dedicated compliance team', 'Priority HMRC liaison', 'Custom reporting', 'On-premise option', 'Volume discounts'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={14} style={{ color: 'rgba(240,237,232,0.22)', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 13, color: 'rgba(240,237,232,0.55)' }}>{f}</span>
                  </div>
                ))}
              </div>

              <a href="mailto:info@techport.uk" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: 48, width: '100%', borderRadius: 14,
                border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.08)',
                color: '#F0EDE8', fontFamily: 'var(--font-sans), sans-serif', fontSize: 13, fontWeight: 600,
                textDecoration: 'none', letterSpacing: '0.03em', textTransform: 'uppercase',
              }}>
                Contact sales
              </a>
            </motion.div>
          </div>

          {/* Trust stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...SPRING, delay: 0.3 }}
            style={{
              display: 'flex', justifyContent: 'center', gap: 48,
              marginTop: 56, paddingTop: 32,
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {[
              { val: '2,400+', label: 'Declarations' },
              { val: '99.8%', label: 'Accuracy' },
              { val: '60s', label: 'Clearance' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: 'var(--font-brand), sans-serif', fontSize: 22, fontWeight: 800, color: '#F0EDE8', letterSpacing: '-0.03em', margin: '0 0 4px' }}>{s.val}</p>
                <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 9, color: 'rgba(240,237,232,0.30)', letterSpacing: '0.10em', textTransform: 'uppercase', margin: 0 }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section style={{
          padding: '48px 52px 80px',
          maxWidth: 640,
          margin: '0 auto',
        }}>
          <p style={{
            fontFamily: 'var(--font-serif), serif',
            fontSize: 13, fontStyle: 'italic',
            color: 'rgba(240,237,232,0.35)',
            textAlign: 'center', marginBottom: 36,
          }}>
            Common questions
          </p>

          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '18px 0' }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%',
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  fontFamily: 'var(--font-sans), sans-serif', fontSize: 15, fontWeight: 600,
                  color: '#F0EDE8', textAlign: 'left',
                }}
              >
                {faq.q}
                <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} transition={SPRING} style={{ flexShrink: 0, marginLeft: 16 }}>
                  <ChevronDown size={16} style={{ color: 'rgba(240,237,232,0.30)' }} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={SPRING} style={{ overflow: 'hidden' }}>
                    <p style={{ margin: 0, paddingTop: 10, fontFamily: 'var(--font-sans), sans-serif', fontSize: 14, color: 'rgba(240,237,232,0.50)', lineHeight: 1.7 }}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </section>

        {/* ═══ Contact strip ═══ */}
        <section style={{ padding: '40px 52px 140px', textAlign: 'center' }}>
          <div style={{ width: 32, height: 1, background: 'rgba(196,154,46,0.30)', margin: '0 auto 24px' }} />
          <p style={{ fontFamily: 'var(--font-serif), serif', fontSize: 16, fontStyle: 'italic', color: 'rgba(240,237,232,0.55)', marginBottom: 12 }}>
            Get in touch
          </p>
          <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 12, color: 'rgba(240,237,232,0.35)', letterSpacing: '0.04em' }}>
            <a href="tel:+442081910609" style={{ color: 'inherit', textDecoration: 'none' }}>+44 208 191 0609</a>
            {' · '}
            <a href="mailto:info@techport.uk" style={{ color: 'inherit', textDecoration: 'none' }}>info@techport.uk</a>
          </p>
          <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: 11, color: 'rgba(240,237,232,0.22)', marginTop: 10 }}>
            Tower 42, 25 Old Broad St, London EC2N 1HN
          </p>
        </section>
      </div>
    </main>
  )
}
