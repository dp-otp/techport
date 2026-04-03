'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Shield, Cloud, Building2, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { GlassCard } from '@/components/ui/GlassCard'
import { TriangulatedMesh } from '@/components/ui/patterns/TriangulatedMesh'
import { HeroGlassPanel } from '@/components/ui/HeroGlassPanel'

const ease = [0.16, 1, 0.3, 1] as const

const DataRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)] last:border-0">
    <span className="text-[var(--text-muted)] text-xs font-[var(--font-sans)]">{label}</span>
    <div className="flex items-center gap-2">
      <span className="font-[var(--font-mono)] text-[13px] text-[var(--text-primary)]">{value}</span>
      <CheckCircle size={14} className="text-[var(--neon)] shrink-0" aria-hidden="true" />
    </div>
  </div>
)

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero"
    >
      <TriangulatedMesh opacity={0.10} />
      <HeroGlassPanel>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-[60fr_40fr] gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease }}
            >
              <Badge variant="teal">HMRC-Recognised Software Provider</Badge>
            </motion.div>

            <div className="flex flex-col gap-3">
              <motion.h1
                className="font-display text-[var(--text-primary)]"
                style={{ fontSize: 'clamp(2.5rem, 6vw, var(--text-7xl))' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease }}
              >
                Customs declarations.
              </motion.h1>
              <motion.h1
                className="font-display text-[var(--text-primary)]"
                style={{ fontSize: 'clamp(2.5rem, 6vw, var(--text-7xl))' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.6, ease }}
              >
                <span className="gradient-text">Automated. Exact.</span>
              </motion.h1>
            </div>

            <motion.p
              className="text-[var(--text-secondary)] font-[var(--font-sans)] leading-[1.65] max-w-[52ch]"
              style={{ fontSize: 'var(--text-lg)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5, ease }}
            >
              Upload your trade documents and receive a CDS-ready XML declaration in under 60
              seconds. All 47 fields audited, validated, and mapped to HMRC specification.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.4, ease }}
            >
              <Button variant="primary" size="lg">
                <Link href="/auth/register" className="contents">Start 10 Free Declarations →</Link>
              </Button>
              <Button variant="ghost" size="lg">
                <Link href="/how-it-works" className="contents">See How It Works</Link>
              </Button>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.74, duration: 0.4, ease }}
              aria-label="Trust indicators"
            >
              {[
                { icon: <Shield size={14} aria-hidden="true" />, label: 'UK GDPR' },
                { icon: <Cloud size={14} aria-hidden="true" />, label: 'Microsoft Azure' },
                { icon: <Building2 size={14} aria-hidden="true" />, label: 'Tower 42, London' },
              ].map(({ icon, label }) => (
                <span
                  key={label}
                  className="flex items-center gap-1.5 text-[13px] text-[var(--text-muted)] font-[var(--font-sans)]"
                >
                  <span className="text-[var(--accent-teal)]">{icon}</span>
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right column — declaration card (white glass, float animation) */}
          <motion.div
            className="theme-dark"
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.7, type: 'spring', stiffness: 120, damping: 20 }}
          >
            <GlassCard variant="teal" className="float-card p-6">
              {/* Status */}
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[var(--neon)] neon-pulse" aria-hidden="true" />
                <span className="text-[12px] text-[var(--text-secondary)] font-[var(--font-sans)]">
                  Processing declaration...
                </span>
              </div>

              {/* Data rows */}
              <div className="mb-4">
                <DataRow label="EORI" value="GB123456789000" />
                <DataRow label="CPC" value="4000 000" />
                <DataRow label="Commodity" value="8471.30.00" />
                <DataRow label="Procedure" value="40 00" />
                <DataRow label="Consignee" value="VERIFIED" />
              </div>

              {/* Progress bar */}
              <div className="mb-5">
                <span className="text-[12px] text-[var(--text-muted)] font-[var(--font-sans)] mb-2 block">
                  Field audit: 47/47 verified
                </span>
                <div
                  className="h-1 rounded-full overflow-hidden"
                  style={{ background: 'var(--border-default)' }}
                  role="progressbar"
                  aria-valuenow={100}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Field audit progress"
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      background: 'var(--gradient-neon)',
                      boxShadow: 'var(--neon-glow-sm)',
                      animation: 'progressBar 3s ease-in-out infinite alternate',
                    }}
                  />
                </div>
              </div>

              <Button variant="neon" fullWidth>
                Submit to HMRC CDS →
              </Button>
            </GlassCard>
          </motion.div>
        </div>
      </div>
      </HeroGlassPanel>
    </section>
  )
}
