import { memo } from 'react'

interface HexTessellationProps {
  opacity?: number
  color?: string
}

export const HexTessellation = memo(function HexTessellation({
  opacity = 0.03,
  color = 'rgba(212,168,75,0.08)',
}: HexTessellationProps) {
  const r = 32
  const w = r * 2
  const h = r * Math.sqrt(3)
  const cols = 50
  const rows = 40
  const svgW = cols * w * 0.75 + w * 0.25
  const svgH = rows * h + h * 0.5

  const hexagons: React.ReactElement[] = []

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = col * w * 0.75 + r
      const cy = row * h + (col % 2 === 1 ? h * 0.5 : 0) + h * 0.5

      // Flat-top hexagon points
      const points = Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI / 3) * i
        const px = cx + r * Math.cos(angle)
        const py = cy + r * Math.sin(angle)
        return `${px},${py}`
      }).join(' ')

      hexagons.push(
        <polygon
          key={`${row}-${col}`}
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="0.6"
        />
      )
    }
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
        viewBox={`0 0 ${svgW} ${svgH}`}
      >
        {hexagons}
      </svg>
    </div>
  )
})
