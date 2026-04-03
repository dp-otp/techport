import { memo } from 'react'

interface DiagonalGridProps {
  opacity?: number
  color?: string
}

export const DiagonalGrid = memo(function DiagonalGrid({
  opacity = 0.035,
  color = 'rgba(59,130,246,0.10)',
}: DiagonalGridProps) {
  const spacing = 40
  const cols = 50
  const rows = 40
  const w = cols * spacing
  const h = rows * spacing

  const lines: React.ReactElement[] = []

  // +45° lines
  for (let i = -(rows); i <= cols + rows; i++) {
    lines.push(
      <line
        key={`a${i}`}
        x1={i * spacing}
        y1={0}
        x2={i * spacing - h}
        y2={h}
        stroke={color}
        strokeWidth="0.5"
      />
    )
  }

  // -45° lines
  for (let i = -(rows); i <= cols + rows; i++) {
    lines.push(
      <line
        key={`b${i}`}
        x1={i * spacing}
        y1={0}
        x2={i * spacing + h}
        y2={h}
        stroke={color}
        strokeWidth="0.5"
      />
    )
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        opacity,
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox={`0 0 ${w} ${h}`}
      >
        {lines}
      </svg>
    </div>
  )
})
