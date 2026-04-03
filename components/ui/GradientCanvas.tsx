'use client'

import { useEffect, useRef } from 'react'

const VERT = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

// Domain-warped aurora on cool white — Inigo Quilez warping technique.
// Produces long sweeping colour bands with zero visible blob edges.
// You cannot point at where one colour ends and another begins.
const FRAG = `
precision mediump float;

uniform float u_time;
uniform float u_scroll;
varying vec2 v_uv;

// Cool white base — bright white, barely tinted
vec3 col_base  = vec3(0.976, 0.974, 0.984);

// Iridescent aurora — baby blue dominant, purple anchor, periwinkle + indigo bridge
vec3 col_blue  = vec3(0.680, 0.780, 0.980); // soft baby blue — muted
vec3 col_periw = vec3(0.720, 0.720, 0.970); // periwinkle — dominant
vec3 col_lav   = vec3(0.780, 0.720, 0.980); // soft lavender
vec3 col_indigo= vec3(0.620, 0.600, 0.940); // muted indigo
vec3 col_turq  = vec3(0.680, 0.880, 0.960); // very soft teal
vec3 col_lilac = vec3(0.860, 0.820, 0.980); // near-white lilac

float hash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p.yx + 19.19);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i),                  hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  vec2 shift = vec2(100.0);
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 5; i++) {
    v += a * noise(p); p = rot * p * 2.1 + shift; a *= 0.48;
  }
  return v;
}

void main() {
  vec2 uv = v_uv;
  uv.y += u_scroll * 0.05;
  float t = u_time * 0.003; // very slow drift

  // === DOMAIN WARPING (Quilez technique) ===
  // Each warp stage feeds into the next, creating long organic flow lines
  // rather than circular blobs. This is what makes aurora look like aurora.

  vec2 q = vec2(
    fbm(uv * 1.2 + vec2(0.000, 0.000) + t * 0.4),
    fbm(uv * 1.2 + vec2(5.200, 1.300) + t * 0.3)
  );

  vec2 r = vec2(
    fbm(uv * 1.0 + 3.5 * q + vec2(1.700, 9.200) + t * 0.15),
    fbm(uv * 1.0 + 3.5 * q + vec2(8.300, 2.800) + t * 0.12)
  );

  // f is the warped field — single float that drives all colour mixing
  float f = fbm(uv * 0.9 + 3.2 * r + t * 0.1);

  // === COLOUR MAPPING ===
  // Blend up through the aurora palette using f as a smooth ramp.
  // No hard steps — everything dissolves into everything else.

  vec3 color = col_base;
  color = mix(color, col_blue,  smoothstep(0.24, 0.58, f) * 0.40);
  color = mix(color, col_periw, smoothstep(0.24, 0.58, f) * 0.58);
  color = mix(color, col_lav,   smoothstep(0.32, 0.62, f) * 0.56);
  color = mix(color, col_indigo,smoothstep(0.52, 0.76, f) * 0.24);
  color = mix(color, col_turq,  smoothstep(0.28, 0.60, f) * 0.22);
  color = mix(color, col_lilac, smoothstep(0.40, 0.66, f) * 0.30);

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  return shader
}

export function GradientCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl')
    if (!gl) return

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT)
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG)
    const prog = gl.createProgram()!
    gl.attachShader(prog, vert)
    gl.attachShader(prog, frag)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )
    const posLoc = gl.getAttribLocation(prog, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uTime   = gl.getUniformLocation(prog, 'u_time')
    const uScroll = gl.getUniformLocation(prog, 'u_scroll')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5)
      canvas.width  = window.innerWidth * dpr
      canvas.height = 90 * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(document.documentElement)

    const frozen = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let time = 0
    let rafId: number

    const getScroll = () =>
      window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1)

    const loop = () => {
      if (!frozen) time += 0.016
      gl.uniform1f(uTime, time)
      gl.uniform1f(uScroll, getScroll())
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100vw',
        height: '90px',
        zIndex: 0,
        pointerEvents: 'none',
        clipPath: 'inset(14px 20px 18px 20px round 18px)',
      }}
      aria-hidden="true"
    />
  )
}
