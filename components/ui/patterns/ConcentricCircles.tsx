import { memo } from 'react'

interface ConcentricCirclesProps {
  opacity?: number
  color?: string
  cx?: string
  cy?: string
}

export const ConcentricCircles = memo(function ConcentricCircles({
  opacity = 0.025,
  color = 'rgba(196,154,46,0.06)',
  cx = '50%',
  cy = '50%',
}: ConcentricCirclesProps) {
  const count = 15
  const startRadius = 40
  const step = 56

  const circles = Array.from({ length: count }, (_, i) => (
    <circle
      key={i}
      cx={cx}
      cy={cy}
      r={startRadius + i * step}
      fill="none"
      stroke={color}
      strokeWidth="0.6"
      strokeOpacity={1 - i * 0.06}
    />
  ))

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
      >
        {circles}
      </svg>
    </div>
  )
})
