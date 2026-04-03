'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function fibonacciSphere(n: number, r: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = []
  const phi = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const rad = Math.sqrt(1 - y * y)
    const theta = phi * i
    pts.push(new THREE.Vector3(Math.cos(theta) * rad * r, y * r, Math.sin(theta) * rad * r))
  }
  return pts
}

const ARC_PAIRS = [
  [0, 200], [50, 400], [100, 600], [150, 350], [200, 700],
  [80, 500], [300, 650], [25, 450], [400, 750], [175, 525],
  [60, 680], [225, 580], [320, 480], [90, 720], [260, 640],
  [10, 550], [340, 610], [130, 760], [280, 440], [370, 690],
]

function Globe() {
  const groupRef = useRef<THREE.Group>(null)

  const dotPositions = useMemo(() => {
    const pts = fibonacciSphere(1100, 2.75)
    const arr = new Float32Array(pts.length * 3)
    pts.forEach((p, i) => {
      arr[i * 3]     = p.x
      arr[i * 3 + 1] = p.y
      arr[i * 3 + 2] = p.z
    })
    return arr
  }, [])

  const arcs = useMemo(() => {
    const pts = fibonacciSphere(1100, 2.75)
    return ARC_PAIRS.flatMap(([a, b]) => {
      const pA = pts[a]; const pB = pts[b]
      if (!pA || !pB) return []
      const mid = new THREE.Vector3()
        .addVectors(pA, pB)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(2.75 * 1.40)
      const curve  = new THREE.QuadraticBezierCurve3(pA, mid, pB)
      const geo    = new THREE.BufferGeometry().setFromPoints(curve.getPoints(52))
      const mat    = new THREE.LineBasicMaterial({ color: 0x00C8AE, transparent: true, opacity: 0.26 })
      return [new THREE.Line(geo, mat)]
    })
  }, [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.042
      groupRef.current.rotation.x  = Math.sin(Date.now() * 0.00012) * 0.06
    }
  })

  return (
    <group ref={groupRef}>
      {/* Dot field */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dotPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.024}
          color={0x00C8AE}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>

      {/* Trade-route arcs */}
      {arcs.map((arc, i) => (
        <primitive key={i} object={arc} />
      ))}

      {/* Subtle inner atmosphere sphere */}
      <mesh>
        <sphereGeometry args={[2.68, 40, 40]} />
        <meshBasicMaterial color={0x003830} transparent opacity={0.10} side={THREE.BackSide} />
      </mesh>
    </group>
  )
}

export function HeroGlobe() {
  return (
    <Canvas
      camera={{ position: [1.6, 0.4, 7.0], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
      style={{
        position: 'absolute',
        inset:    0,
        zIndex:   0,
      }}
    >
      <Globe />
    </Canvas>
  )
}
