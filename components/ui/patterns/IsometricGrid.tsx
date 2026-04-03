import { memo } from 'react'

interface IsometricGridProps {
  opacity?: number
  className?: string
}

export const IsometricGrid = memo(function IsometricGrid({
  opacity = 0.04,
  className = '',
}: IsometricGridProps) {
  const spacing = 24
  const cols = 60
  const rows = 40

  const lines: React.ReactElement[] = []
  const w = cols * spacing
  const h = rows * spacing

  // Horizontal lines
  for (let i = 0; i <= rows; i++) {
    lines.push(
      <line
        key={`h${i}`}
        x1={0}
        y1={i * spacing}
        x2={w}
        y2={i * spacing}
        stroke="currentColor"
        strokeWidth="0.5"
      />
    )
  }

  // 60° lines (left-leaning)
  const diag1Count = cols + rows
  for (let i = -rows; i <= cols; i++) {
    const x1 = i * spacing
    const y1 = 0
    const x2 = i * spacing + h * Math.tan(Math.PI / 3)
    const y2 = h
    lines.push(
      <line
        key={`d1${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth="0.5"
      />
    )
  }

  // 120° lines (right-leaning)
  for (let i = -rows; i <= diag1Count; i++) {
    const x1 = i * spacing
    const y1 = 0
    const x2 = i * spacing - h * Math.tan(Math.PI / 3)
    const y2 = h
    lines.push(
      <line
        key={`d2${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth="0.5"
      />
    )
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
        xmlns="http://www.w3.org/2000/svg"
        className="text-[var(--accent-teal)] w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox={`0 0 ${w} ${h}`}
      >
        {lines}
      </svg>
    </div>
  )
})
