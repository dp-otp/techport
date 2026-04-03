import { memo } from 'react'

interface NoiseGrainProps {
  opacity?: number
  className?: string
}

export const NoiseGrain = memo(function NoiseGrain({
  opacity = 0.04,
  className = '',
}: NoiseGrainProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none will-change-opacity ${className}`}
      style={{ opacity, mixBlendMode: 'overlay' }}
      aria-hidden="true"
    >
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id="noise-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>
      <div
        className="absolute inset-0"
        style={{ filter: 'url(#noise-grain)', opacity: 1 }}
      />
    </div>
  )
})
