import { CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { VoronoiField } from '@/components/ui/patterns/VoronoiField'

interface AuthLayoutProps {
  children: React.ReactNode
}

const trustItems = [
  'HMRC-Recognised Software Provider',
  '60-second automated field audit',
  '10 free declarations to start',
]

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel — dark, hidden on mobile */}
      <div
        className="theme-dark hidden lg:flex w-1/2 flex-col items-center justify-center p-12 relative overflow-hidden"
        style={{ background: 'var(--gradient-hero)' }}
      >
        <VoronoiField opacity={0.05} />
        <div className="relative z-10 max-w-sm text-center flex flex-col items-center gap-8">
          <Link href="/" className="wordmark text-[var(--text-primary)] text-xl" aria-label="Techport home">
            TECHPORT
          </Link>
          <h2 className="font-display text-[var(--text-primary)]" style={{ fontSize: 'var(--text-4xl)' }}>
            The compliance platform built for precision.
          </h2>
          <ul className="flex flex-col gap-3 text-left w-full" role="list">
            {trustItems.map(item => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle2
                  size={16}
                  className="text-[var(--neon)] shrink-0"
                  style={{ filter: 'drop-shadow(0 0 4px var(--neon))' }}
                  aria-hidden="true"
                />
                <span className="text-[var(--text-secondary)] font-[var(--font-sans)] text-sm">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right panel */}
      <div
        className="flex-1 flex items-center justify-center p-6 lg:p-12"
        style={{ background: 'var(--bg-base)' }}
      >
        <div className="w-full max-w-[400px]">
          {/* Mobile wordmark */}
          <Link href="/" className="wordmark text-[var(--text-primary)] block mb-8 lg:hidden" aria-label="Techport home">
            TECHPORT
          </Link>
          {children}
        </div>
      </div>
    </div>
  )
}
