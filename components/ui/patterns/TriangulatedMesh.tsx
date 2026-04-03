'use client'

import { memo, useState, useEffect, useRef } from 'react'

interface Point { x: number; y: number; vx: number; vy: number }

function seededRng(seed: number) {
  let s = seed
  return () => {
    s = Math.imul(s ^ (s >>> 16), 0x45d9f3b)
    s = Math.imul(s ^ (s >>> 16), 0x45d9f3b)
    s ^= s >>> 16
    return ((s >>> 0) / 0xffffffff)
  }
}

function buildPoints(w: number, h: number): Point[] {
  const rand = seededRng(7919)
  const cols = 9
  const rows = 6
  const points: Point[] = []

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      points.push({
        x: (c / cols) * w + (rand() - 0.5) * (w / cols) * 0.72,
        y: (r / rows) * h + (rand() - 0.5) * (h / rows) * 0.72,
        vx: (rand() - 0.5) * 0.28,
        vy: (rand() - 0.5) * 0.28,
      })
    }
  }
  for (let i = 0; i < 18; i++) {
    points.push({
      x: rand() * w,
      y: rand() * h,
      vx: (rand() - 0.5) * 0.28,
      vy: (rand() - 0.5) * 0.28,
    })
  }
  return points
}

function getEdges(points: Point[], threshold: number): [number, number][] {
  const edges: [number, number][] = []
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x
      const dy = points[i].y - points[j].y
      if (dx * dx + dy * dy < threshold * threshold) edges.push([i, j])
    }
  }
  return edges
}

interface TriangulatedMeshProps {
  opacity?: number
  className?: string
}

export const TriangulatedMesh = memo(function TriangulatedMesh({
  opacity = 0.10,
  className = '',
}: TriangulatedMeshProps) {
  const [mounted, setMounted] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)
  const pointsRef = useRef<Point[]>([])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const W = 1200
    const H = 800
    const threshold = (W / 9) * 1.65

    pointsRef.current = buildPoints(W, H)

    const svg = svgRef.current
    if (!svg) return

    const edgeGroup = svg.querySelector<SVGGElement>('#mesh-edges')
    const nodeGroup = svg.querySelector<SVGGElement>('#mesh-nodes')
    if (!edgeGroup || !nodeGroup) return

    // Pre-create DOM elements
    const pts = pointsRef.current
    const edges = getEdges(pts, threshold)

    // Clear and build lines
    while (edgeGroup.firstChild) edgeGroup.removeChild(edgeGroup.firstChild)
    while (nodeGroup.firstChild) nodeGroup.removeChild(nodeGroup.firstChild)

    const lines: SVGLineElement[] = edges.map(() => {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line')
      edgeGroup.appendChild(line)
      return line
    })

    const circles: SVGCircleElement[] = pts.map(() => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      circle.setAttribute('r', '2.2')
      nodeGroup.appendChild(circle)
      return circle
    })

    const frozen = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const tick = () => {
      if (!frozen) {
        for (const p of pts) {
          p.x += p.vx
          p.y += p.vy
          // Soft bounce at canvas edges
          if (p.x < 0 || p.x > W) p.vx *= -1
          if (p.y < 0 || p.y > H) p.vy *= -1
        }
      }

      // Re-compute edges based on current positions
      let ei = 0
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (ei >= lines.length) break
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const line = lines[ei++]
          if (dx * dx + dy * dy < threshold * threshold) {
            line.setAttribute('x1', String(pts[i].x))
            line.setAttribute('y1', String(pts[i].y))
            line.setAttribute('x2', String(pts[j].x))
            line.setAttribute('y2', String(pts[j].y))
            line.setAttribute('opacity', '0.5')
          } else {
            line.setAttribute('opacity', '0')
          }
        }
      }

      circles.forEach((c, i) => {
        c.setAttribute('cx', String(pts[i].x))
        c.setAttribute('cy', String(pts[i].y))
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [mounted])

  if (!mounted) return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} aria-hidden="true" />
  )

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden will-change-transform ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="text-[var(--accent-teal)]"
      >
        <g id="mesh-edges" stroke="currentColor" strokeWidth="0.7" />
        <g id="mesh-nodes" fill="currentColor" opacity="0.7" />
      </svg>
    </div>
  )
})
