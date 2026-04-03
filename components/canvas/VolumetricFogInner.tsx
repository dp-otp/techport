'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
uniform float uTime;
varying vec2 vUv;

float noise(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float smoothNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float a = noise(i);
  float b = noise(i + vec2(1.0, 0.0));
  float c = noise(i + vec2(0.0, 1.0));
  float d = noise(i + vec2(1.0, 1.0));

  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  vec2 shift = vec2(100.0);
  for (int i = 0; i < 4; i++) {
    v += a * smoothNoise(p);
    p = p * 2.0 + shift;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.3;

  vec2 p = uv * 3.0 + vec2(t * 0.1, t * 0.07);
  float fog = fbm(p + fbm(p + fbm(p)));

  // Deep ocean palette: petrol base → neon aqua
  vec3 baseColor = vec3(0.027, 0.055, 0.059); // #070E0F petrol
  vec3 fogColor  = vec3(0.0, 0.91, 0.8);      // #00E8CC neon aqua

  vec3 col = mix(baseColor, fogColor, fog * 0.5);

  float alpha = fog * 0.06 + 0.02;
  gl_FragColor = vec4(col, clamp(alpha, 0.03, 0.08));
}
`

function FogMesh() {
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef = useRef<THREE.ShaderMaterial>(null)

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.elapsedTime
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[20, 12]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        uniforms={{ uTime: { value: 0 } }}
        depthWrite={false}
      />
    </mesh>
  )
}

export function VolumetricFogInner() {
  const pixelRatio = typeof window !== 'undefined'
    ? Math.min(2, window.devicePixelRatio)
    : 1

  return (
    <Canvas
      style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none' }}
      gl={{ alpha: true, premultipliedAlpha: false, antialias: false }}
      dpr={pixelRatio}
      camera={{ position: [0, 0, 6], fov: 60 }}
    >
      <FogMesh />
    </Canvas>
  )
}
