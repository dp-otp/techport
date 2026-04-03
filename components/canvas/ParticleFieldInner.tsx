'use client'

import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function buildParticleData(count: number) {
  const positions = new Float32Array(count * 3)
  const velocities = new Float32Array(count * 3)
  const r = () => Math.random()
  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (r() - 0.5) * 20
    positions[i * 3 + 1] = (r() - 0.5) * 12
    positions[i * 3 + 2] = (r() - 0.5) * 8
    velocities[i * 3]     = (r() - 0.5) * 0.002
    velocities[i * 3 + 1] = (r() - 0.5) * 0.002
    velocities[i * 3 + 2] = 0
  }
  return { positions, velocities }
}

// Module-level cache so Math.random() is never called during render
const particleCache = new Map<number, { positions: Float32Array; velocities: Float32Array }>()
function getParticleData(count: number) {
  if (!particleCache.has(count)) particleCache.set(count, buildParticleData(count))
  return particleCache.get(count)!
}

function Particles({ count }: { count: number }) {
  const meshRef = useRef<THREE.Points>(null)
  const { viewport } = useThree()

  const [mousePos, setMousePos] = useState<[number, number]>([9999, 9999])

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      setMousePos([
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      ])
    }
    window.addEventListener('mousemove', handle, { passive: true })
    return () => window.removeEventListener('mousemove', handle)
  }, [])

  const { positions, velocities } = getParticleData(count)

  const posRef = useRef(positions)
  const velRef = useRef(velocities)

  useFrame((state) => {
    if (!meshRef.current) return
    const pos = posRef.current
    const vel = velRef.current
    const t = state.clock.elapsedTime

    const mx = mousePos[0] * (viewport.width / 2)
    const my = mousePos[1] * (viewport.height / 2)

    for (let i = 0; i < count; i++) {
      const ix = i * 3
      const iy = i * 3 + 1

      // Perlin-like noise drift
      pos[ix] += vel[ix] + Math.sin(t * 0.3 + i * 0.1) * 0.003
      pos[iy] += vel[iy] + Math.cos(t * 0.25 + i * 0.15) * 0.002

      // Boundary wrap
      if (pos[ix] > 10) pos[ix] = -10
      if (pos[ix] < -10) pos[ix] = 10
      if (pos[iy] > 6) pos[iy] = -6
      if (pos[iy] < -6) pos[iy] = 6

      // Mouse repulsion
      const dx = pos[ix] - mx
      const dy = pos[iy] - my
      const dist = Math.sqrt(dx * dx + dy * dy)
      const repulseRadius = 2.5
      if (dist < repulseRadius) {
        const force = (repulseRadius - dist) / repulseRadius * 0.04
        pos[ix] += (dx / dist) * force
        pos[iy] += (dy / dist) * force
      }
    }

    const geom = meshRef.current.geometry as THREE.BufferGeometry
    const attr = geom.getAttribute('position') as THREE.BufferAttribute
    attr.set(pos)
    attr.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#00E8CC"
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  )
}

export function ParticleFieldInner() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const count = isMobile ? 0 : 400
  const pixelRatio = typeof window !== 'undefined'
    ? Math.min(2, window.devicePixelRatio)
    : 1

  if (count === 0) return null

  return (
    <Canvas
      className="absolute inset-0"
      style={{ position: 'absolute', inset: 0, zIndex: -1 }}
      gl={{ alpha: true, premultipliedAlpha: false, antialias: false }}
      dpr={pixelRatio}
      camera={{ position: [0, 0, 8], fov: 60 }}
    >
      <Particles count={count} />
    </Canvas>
  )
}
