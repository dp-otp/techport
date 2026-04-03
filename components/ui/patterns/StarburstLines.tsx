import { memo } from 'react'

interface StarburstLinesProps {
  opacity?: number
  cx?: number
  cy?: number
  count?: number
}

export const StarburstLines = memo(function StarburstLines({
  opacity = 0.07,
  cx = 980,
  cy = 80,
  count = 32,
}: StarburstLinesProps) {
  const innerR = 40
  const outerLengths = [520, 380, 290]

  const lines = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2
    const outerR = outerLengths[i % 3]
    return {
      x1: cx + innerR * Math.cos(angle),
      y1: cy + innerR * Math.sin(angle),
      x2: cx + outerR * Math.cos(angle),
      y2: cy + outerR * Math.sin(angle),
    }
  })

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden will-change-opacity"
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="text-[var(--accent-teal)]"
      >
        {lines.map((l, i) => (
          <line
            key={i}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        ))}
        <circle
          cx={cx}
          cy={cy}
          r={innerR - 4}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.6"
        />
      </svg>
    </div>
  )
})
