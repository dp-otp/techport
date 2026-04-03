'use client'

import dynamic from 'next/dynamic'

const VolumetricFogInner = dynamic(
  () => import('./VolumetricFogInner').then(m => ({ default: m.VolumetricFogInner })),
  { ssr: false }
)

export function VolumetricFog() {
  return <VolumetricFogInner />
}
