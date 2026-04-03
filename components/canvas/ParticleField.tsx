'use client'

import dynamic from 'next/dynamic'

const ParticleFieldInner = dynamic(
  () => import('./ParticleFieldInner').then(m => ({ default: m.ParticleFieldInner })),
  { ssr: false }
)

export function ParticleField({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <ParticleFieldInner />
    </div>
  )
}
