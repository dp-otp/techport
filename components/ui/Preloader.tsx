'use client'

import { useEffect, useState } from 'react'

type Phase = 'pre' | 'run' | 'exit' | 'gone'

const LETTERS = ['T', 'E', 'C', 'H', 'P', 'O', 'R', 'T']

export function Preloader() {
  const [phase, setPhase] = useState<Phase>('pre')

  useEffect(() => {
    const t0 = setTimeout(() => setPhase('run'),  80)
    const t1 = setTimeout(() => setPhase('exit'), 2100)
    const t2 = setTimeout(() => setPhase('gone'), 2700)
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (phase === 'gone') return null

  const running = phase === 'run' || phase === 'exit'
  const exiting = phase === 'exit'

  return (
    <>
      <style>{`
        /*
          _stamp_in:
            The stamp circle contracts from 3.4× with spring overshoot —
            cubic-bezier(0.34,1.56,0.64,1) exceeds 1.0 so the scale
            briefly undershoots before snapping to rest.
        */
        @keyframes _stamp_in {
          0% {
            animation-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
            transform: scale(3.4);
            opacity: 0;
            filter: blur(20px);
          }
          14% { opacity: 1; }
          100% { transform: scale(1); opacity: 1; filter: blur(0); }
        }

        /*
          _logo_spin:
            Starts at -720° (two turns behind) and arrives at 0° —
            clockwise spin. cubic-bezier(0.12,0.8,0.32,1) fires with
            very high initial angular velocity and bleeds off quickly,
            mimicking a flicked fidget spinner losing energy to friction.
            Scale grows from 0.35 simultaneously — it materialises
            as it decelerates into position.
        */
        @keyframes _logo_spin {
          from {
            transform: rotate(-720deg) scale(0.35);
            filter: blur(4px);
          }
          to {
            transform: rotate(0deg) scale(1);
            filter: blur(0);
          }
        }
        @keyframes _logo_fade {
          0%   { opacity: 0; }
          18%  { opacity: 1; }
          100% { opacity: 1; }
        }

        /*
          _letter_drop:
            Each TECHPORT letter drops in from above with blur cleared.
        */
        @keyframes _letter_drop {
          from { opacity: 0; transform: translateY(-9px); filter: blur(5px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0);   }
        }

        @keyframes _fade_in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        @keyframes _stamp_out {
          from { opacity: 1; transform: scale(1) translateY(0);     filter: blur(0);    }
          to   { opacity: 0; transform: scale(0.88) translateY(-32px); filter: blur(10px); }
        }
        @keyframes _bg_out {
          to { opacity: 0; }
        }
      `}</style>

      {/* Dark field */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: '#07090A',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: exiting
            ? '_bg_out 0.55s 0.22s cubic-bezier(0.4,0,1,1) forwards'
            : 'none',
          pointerEvents: exiting ? 'none' : 'all',
        }}
      >
        {/* Stamp */}
        <div
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: exiting
              ? '_stamp_out 0.48s cubic-bezier(0.4,0,0.6,1) forwards'
              : running
              ? '_stamp_in 1.05s linear both'
              : 'none',
            opacity: running ? undefined : 0,
          }}
        >
          {/* Content — no rings */}
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: '10px',
          }}>

            {/* UK · CUSTOMS overline */}
            <span style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '7px', fontWeight: 500,
              letterSpacing: '0.26em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.35)',
              animation: running
                ? '_fade_in 0.5s ease-out 1.18s both'
                : 'none',
            }}>
              UK · CUSTOMS
            </span>

            {/* Logo — fidget spin into center */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png"
              alt=""
              style={{
                width: '62px', height: '62px',
                objectFit: 'contain',
                animation: running
                  ? [
                      '_logo_spin 1.40s cubic-bezier(0.12,0.8,0.32,1) 0.06s both',
                      '_logo_fade 1.40s ease-out 0.06s both',
                    ].join(', ')
                  : 'none',
                opacity: 0,
              }}
            />

            {/* TECHPORT — letter by letter, after spin settles */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {LETTERS.map((letter, i) => (
                <span
                  key={i}
                  style={{
                    fontFamily: 'var(--font-brand), sans-serif',
                    fontSize: '16px', fontWeight: 800,
                    letterSpacing: '0.05em', lineHeight: 1,
                    color: '#F0EDE8',
                    display: 'inline-block',
                    animation: running
                      ? `_letter_drop 0.38s cubic-bezier(0.22,1,0.36,1) ${1.20 + i * 0.036}s both`
                      : 'none',
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>

            {/* Gold rule */}
            <div style={{
              width: '28px', height: '1px',
              background: 'linear-gradient(to right, transparent, rgba(196,154,46,0.65), transparent)',
              animation: running
                ? '_fade_in 0.4s ease-out 1.58s both'
                : 'none',
            }} />

            {/* CDS DECLARATIONS */}
            <span style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '6px', fontWeight: 500,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.35)',
              animation: running
                ? '_fade_in 0.4s ease-out 1.68s both'
                : 'none',
            }}>
              CDS DECLARATIONS
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
