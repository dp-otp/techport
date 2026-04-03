'use client'

import { useEffect, useRef } from 'react'

interface Line {
  baseY:       number
  phases:      [number, number, number]
  amps:        [number, number, number]   // fraction of canvas height
  speeds:      [number, number, number]   // rad/s — very slow
  fadeDelay:   number                     // ms before this line fades in
  targetAlpha: number
}

function lcg(seed: number) {
  let s = (seed + 1) >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

const N     = 30
const FREQS = [1.2, 3.1, 6.4] as const   // spatial harmonics (cycles per viewport width)
const STEP  = 4                            // px between sample points

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setSize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    setSize()
    window.addEventListener('resize', setSize, { passive: true })

    const rng = lcg(42)
    const lines: Line[] = Array.from({ length: N }, (_, i) => ({
      baseY:       0.06 + (i / (N - 1)) * 0.88,
      phases:      [rng() * 6.2832, rng() * 6.2832, rng() * 6.2832],
      amps:        [0.09 + rng() * 0.07, 0.030 + rng() * 0.025, 0.010 + rng() * 0.010],
      speeds:      [0.040 + rng() * 0.020, 0.065 + rng() * 0.040, 0.095 + rng() * 0.050],
      fadeDelay:   (i / (N - 1)) * 1800,
      targetAlpha: 0.55 + rng() * 0.45,
    }))

    // Pre-allocate y buffer (supports up to 4K wide)
    const ys = new Float32Array(Math.ceil(3840 / STEP) + 4)

    let raf = 0
    const t0 = performance.now()

    const frame = (now: number) => {
      const elapsed = now - t0
      const t = elapsed * 0.001
      const w = canvas.width
      const h = canvas.height
      const pts = Math.ceil(w / STEP)

      ctx.clearRect(0, 0, w, h)

      for (let li = 0; li < N; li++) {
        const line = lines[li]
        const age = elapsed - line.fadeDelay
        if (age <= 0) continue

        const progress = Math.min(age / 900, 1)
        const alpha = (1 - (1 - progress) ** 3) * line.targetAlpha

        // Pre-compute y values once, reuse across 3 draw passes
        for (let i = 0; i <= pts; i++) {
          const xn = i / pts
          let y = line.baseY * h
          y += Math.sin(xn * 6.2832 * FREQS[0] + line.phases[0] + t * line.speeds[0]) * line.amps[0] * h
          y += Math.sin(xn * 6.2832 * FREQS[1] + line.phases[1] + t * line.speeds[1]) * line.amps[1] * h
          y += Math.sin(xn * 6.2832 * FREQS[2] + line.phases[2] + t * line.speeds[2]) * line.amps[2] * h
          ys[i] = y
        }

        // Pass 1 — soft drop shadow
        ctx.beginPath()
        ctx.moveTo(0, ys[0] + 2.5)
        for (let i = 1; i <= pts; i++) ctx.lineTo(i * STEP, ys[i] + 2.5)
        ctx.strokeStyle = `rgba(48,68,66,${alpha * 0.14})`
        ctx.lineWidth = 2.8
        ctx.stroke()

        // Pass 2 — main line
        ctx.beginPath()
        ctx.moveTo(0, ys[0])
        for (let i = 1; i <= pts; i++) ctx.lineTo(i * STEP, ys[i])
        ctx.strokeStyle = `rgba(100,122,120,${alpha * 0.54})`
        ctx.lineWidth = 1.15
        ctx.stroke()

        // Pass 3 — rim highlight
        ctx.beginPath()
        ctx.moveTo(0, ys[0] - 1)
        for (let i = 1; i <= pts; i++) ctx.lineTo(i * STEP, ys[i] - 1)
        ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.60})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      }

      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', setSize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position:      'fixed',
        inset:         0,
        width:         '100%',
        height:        '100%',
        zIndex:        0,
        pointerEvents: 'none',
      }}
    />
  )
}
