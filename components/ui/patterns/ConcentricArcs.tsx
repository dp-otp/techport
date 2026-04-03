import { memo } from 'react'

interface ConcentricArcsProps {
  opacity?: number
  className?: string
  corner?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

export const ConcentricArcs = memo(function ConcentricArcs({
  opacity = 0.06,
  className = '',
  corner = 'bottom-right',
}: ConcentricArcsProps) {
  const arcs: React.ReactElement[] = []
  const count = 10
  const startRadius = 80
  const step = 80

  let cx = 0
  let cy = 0
  let startAngle = 0
  let endAngle = 0

  switch (corner) {
    case 'top-left':
      cx = 0; cy = 0; startAngle = 0; endAngle = 90
      break
    case 'top-right':
      cx = 1200; cy = 0; startAngle = 90; endAngle = 180
      break
    case 'bottom-left':
      cx = 0; cy = 800; startAngle = 270; endAngle = 360
      break
    case 'bottom-right':
    default:
      cx = 1200; cy = 800; startAngle = 180; endAngle = 270
      break
  }

  const toRad = (deg: number) => (deg * Math.PI) / 180

  for (let i = 0; i < count; i++) {
    const r = startRadius + i * step
    const x1 = cx + r * Math.cos(toRad(startAngle))
    const y1 = cy + r * Math.sin(toRad(startAngle))
    const x2 = cx + r * Math.cos(toRad(endAngle))
    const y2 = cy + r * Math.sin(toRad(endAngle))

    arcs.push(
      <path
        key={i}
        d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity={1 - i * 0.08}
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
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="text-[var(--accent-teal)]"
      >
        {arcs}
      </svg>
    </div>
  )
})
