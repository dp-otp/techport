import { memo, useMemo } from 'react'

interface VoronoiFieldProps {
  opacity?: number
  className?: string
  seed?: number
}

function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

export const VoronoiField = memo(function VoronoiField({
  opacity = 0.03,
  className = '',
  seed = 42,
}: VoronoiFieldProps) {
  const paths = useMemo(() => {
    const rand = seededRandom(seed)
    const W = 1200
    const H = 800
    const points: [number, number][] = []
    const count = 30

    for (let i = 0; i < count; i++) {
      points.push([rand() * W, rand() * H])
    }

    // Simple approximate Voronoi edges using nearest-neighbour sampling
    const pathData: string[] = []
    // Build edge paths between neighbouring Voronoi cells
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const [x1, y1] = points[i]
        const [x2, y2] = points[j]
        const dist = Math.hypot(x2 - x1, y2 - y1)
        if (dist < 300) {
          const mx = (x1 + x2) / 2
          const my = (y1 + y2) / 2
          const ctrl1x = mx + (y2 - y1) * 0.1
          const ctrl1y = my - (x2 - x1) * 0.1
          pathData.push(`M ${x1} ${y1} Q ${ctrl1x} ${ctrl1y} ${x2} ${y2}`)
        }
      }
    }

    return pathData
  }, [seed])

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
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        ))}
      </svg>
    </div>
  )
})
