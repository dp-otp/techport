import { memo } from 'react'

interface GoldenSpiralArcsProps {
  opacity?: number
  className?: string
}

const PHI = 1.618033988749895

export const GoldenSpiralArcs = memo(function GoldenSpiralArcs({
  opacity = 0.05,
  className = '',
}: GoldenSpiralArcsProps) {
  const arcs: React.ReactElement[] = []
  const cx = 900
  const cy = 600
  let r = 30
  let angle = 0

  for (let i = 0; i < 12; i++) {
    const startAngle = angle
    const endAngle = angle + Math.PI / 2

    const x1 = cx + r * Math.cos(startAngle)
    const y1 = cy + r * Math.sin(startAngle)
    const x2 = cx + r * Math.cos(endAngle)
    const y2 = cy + r * Math.sin(endAngle)

    const largeArc = 0
    const sweep = 1

    arcs.push(
      <path
        key={i}
        d={`M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2} ${y2}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    )

    r *= PHI
    angle += Math.PI / 2
  }

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden will-change-opacity ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="text-[var(--accent-gold)]"
      >
        {arcs}
      </svg>
    </div>
  )
})
