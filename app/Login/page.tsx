'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

const SPRING = { type: 'spring' as const, stiffness: 50, damping: 20 }

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (mode === 'register') {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      })
      if (!res.ok) {
        const data = await res.json()
        setError(data.error || 'Registration failed')
        setLoading(false)
        return
      }
    }

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    setLoading(false)

    if (result?.error) {
      setError('Invalid email or password')
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <main style={{
      background: '#0C1718',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
    }}>
      {/* Logo + Wordmark */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '40px',
        }}
      >
        <img
          src="/images/logo.png"
          alt="Techport"
          style={{ width: '40px', height: '40px', borderRadius: '10px' }}
        />
        <span style={{
          fontFamily: 'var(--font-wordmark), sans-serif',
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '0.12em',
          color: '#ECF0F2',
        }}>
          TECHPORT
        </span>
      </motion.div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING, delay: 0.08 }}
        style={{ width: '100%', maxWidth: '440px' }}
      >
        <GlassCard variant="card" style={{ padding: '48px 40px' }}>
          <h1 style={{
            fontFamily: 'var(--font-brand), sans-serif',
            fontSize: '28px',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: '#ECF0F2',
            marginBottom: '8px',
          }}>
            Sign in
          </h1>
          <p style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '13px',
            color: 'rgba(236,240,242,0.40)',
            marginBottom: '32px',
          }}>
            Access your customs declarations dashboard
          </p>

          {error && (
            <div style={{
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'rgba(220,38,38,0.10)',
              border: '1px solid rgba(220,38,38,0.20)',
              color: '#ef4444',
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '13px',
              marginBottom: '8px',
            }}>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                fontWeight: 500,
                color: 'rgba(236,240,242,0.56)',
                display: 'block',
                marginBottom: '8px',
              }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                style={{
                  width: '100%',
                  height: '48px',
                  padding: '0 16px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.04)',
                  color: '#ECF0F2',
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = 'rgba(196,154,46,0.30)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </div>

            <div>
              <label style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                fontWeight: 500,
                color: 'rgba(236,240,242,0.56)',
                display: 'block',
                marginBottom: '8px',
              }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  height: '48px',
                  padding: '0 16px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.04)',
                  color: '#ECF0F2',
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = 'rgba(196,154,46,0.30)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(196,154,46,0.28)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              style={{
                width: '100%',
                height: '48px',
                borderRadius: '12px',
                border: '1px solid rgba(196,154,46,0.25)',
                background: 'linear-gradient(145deg, rgba(196,154,46,0.15) 0%, rgba(10,10,8,0.95) 100%)',
                color: '#C49A2E',
                fontFamily: 'var(--font-rounded), sans-serif',
                fontSize: '15px',
                fontWeight: 700,
                cursor: 'pointer',
                marginTop: '8px',
                boxShadow: '8px 8px 24px rgba(0,0,0,0.50), -4px -4px 12px rgba(196,154,46,0.06), inset 0 1px 0 rgba(196,154,46,0.15)',
              }}
            >
              {loading ? 'Signing in...' : mode === 'register' ? 'Create account' : 'Sign in'}
            </motion.button>
          </form>

          <a
            href="#"
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: '20px',
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '13px',
              color: 'rgba(236,240,242,0.30)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(236,240,242,0.60)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(236,240,242,0.30)'}
          >
            Forgot password?
          </a>

          {/* Divider */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            margin: '24px 0',
          }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
            <span style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '12px',
              color: 'rgba(236,240,242,0.20)',
            }}>
              or
            </span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
          </div>

          <a
            href="/pricing"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '44px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.10)',
              background: 'rgba(255,255,255,0.03)',
              color: 'rgba(236,240,242,0.56)',
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'border-color 0.2s ease, color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.20)'
              e.currentTarget.style.color = '#ECF0F2'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'
              e.currentTarget.style.color = 'rgba(236,240,242,0.56)'
            }}
          >
            Start free trial
          </a>
        </GlassCard>
      </motion.div>

      {/* Below card */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...SPRING, delay: 0.20 }}
        style={{
          marginTop: '28px',
          fontFamily: 'var(--font-sans), sans-serif',
          fontSize: '13px',
          color: 'rgba(236,240,242,0.25)',
        }}
      >
        Need an account?{' '}
        <a
          href="tel:+442081910609"
          style={{
            color: 'rgba(236,240,242,0.45)',
            textDecoration: 'none',
            borderBottom: '1px solid rgba(236,240,242,0.15)',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#ECF0F2'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(236,240,242,0.45)'}
        >
          Get in touch
        </a>
      </motion.p>
    </main>
  )
}
