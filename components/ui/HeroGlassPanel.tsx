'use client'

import type { ReactNode } from 'react'

export function HeroGlassPanel({ children }: { children: ReactNode }) {
  return (
    // Frame — positions the panel 12px inside the section perimeter.
    // No overflow:hidden here so the chromatic ::before ring isn't clipped.
    <div className="hero-glass-frame">

      {/* ── Glass surface ─────────────────────────────────────────────────
          The actual material layer. overflow:hidden clips the blur and
          noise textures to the rounded rect boundary.
      ─────────────────────────────────────────────────────────────────── */}
      <div className="hero-glass-surface">

        {/* Layer 1 — Micro-surface grain: gives the glass physical texture
            so it doesn't read as a flat CSS blur.                        */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 1, opacity: 0.022, mixBlendMode: 'overlay' }}
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <filter id="glass-grain" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.65"
                numOctaves="4"
                seed="29"
                result="grain"
              />
              <feColorMatrix type="saturate" values="0" in="grain" result="greyGrain" />
              <feBlend in="SourceGraphic" in2="greyGrain" mode="overlay" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter="url(#glass-grain)" fill="white" />
        </svg>

        {/* Layer 2 — Specular highlights: bright white arcs that sell the
            illusion of a convex glass surface catching a directional light.
            Primary: wide sweep top-left. Secondary: smaller bounce right. */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            background: [
              // Primary sweep — wide diagonal arc, top-left origin
              'radial-gradient(ellipse 72% 34% at 16% 4%, rgba(255,255,255,0.76) 0%, rgba(255,255,255,0.22) 38%, transparent 62%)',
              // Secondary glint — smaller, upper-right
              'radial-gradient(ellipse 32% 16% at 88% 5%, rgba(255,255,255,0.48) 0%, transparent 55%)',
              // Caustic tail — bottom-right, very faint counter-light
              'radial-gradient(ellipse 20% 12% at 88% 90%, rgba(255,255,255,0.24) 0%, transparent 54%)',
            ].join(','),
          }}
        />

        {/* Layer 3 — Iridescent tints: spectral colour bleeding through the
            glass from the background, as if the lens is slightly prismatic.
            soft-light blend keeps it from overpowering the white surface.  */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            mixBlendMode: 'soft-light',
            opacity: 0.50,
            background: [
              'radial-gradient(ellipse 40% 24% at 10% 22%, rgba(160,175,255,1) 0%, transparent 65%)',
              'radial-gradient(ellipse 34% 20% at 90% 18%, rgba(140,255,215,1) 0%, transparent 60%)',
              'radial-gradient(ellipse 28% 18% at 82% 82%, rgba(210,145,255,1) 0%, transparent 56%)',
              'radial-gradient(ellipse 24% 16% at 20% 82%, rgba(255,200,160,1) 0%, transparent 52%)',
            ].join(','),
          }}
        />

        {/* Layer 4 — Inner rim light: inset shadow suggesting physical edge
            thickness. Top and left catch the light; bottom/right in shadow. */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 4,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            boxShadow: [
              'inset 0 1px 0 rgba(255,255,255,0.96)',
              'inset 1px 0 0 rgba(255,255,255,0.70)',
              'inset 0 -1px 0 rgba(0,0,0,0.04)',
              'inset -1px 0 0 rgba(0,0,0,0.03)',
            ].join(','),
          }}
        />

        {/* Content */}
        <div className="relative" style={{ zIndex: 10 }}>
          {children}
        </div>

      </div>
    </div>
  )
}
