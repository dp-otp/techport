import type { SVGProps } from 'react'

/**
 * Techport T mark — two disconnected italic parallelograms.
 * Crossbar: full-width, slanted ~15°
 * Stem:     16px wide, ~8px uniform gap below crossbar, matching slant
 */
export function TechportMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 56 72"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {/* Crossbar — italic parallelogram, 14px thick */}
      <polygon points="2,15 54,1 54,15 2,29" />

      {/* Stem — slightly slanted, matching angle, 8px gap */}
      <polygon points="20,32 36,28 35,72 19,72" />
    </svg>
  )
}
