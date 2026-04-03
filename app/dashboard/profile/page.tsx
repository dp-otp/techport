'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SignaturePad } from '@/components/ui/SignaturePad'
import type { CSSProperties } from 'react'

interface UserProfile {
  id: string
  name: string
  email: string
  company: string
  eoriNumber: string
  signature: string | null
  memberSince: string
  totalDeclarations: number
}

const inputStyle: CSSProperties = {
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '13px',
  padding: '10px 14px',
  borderRadius: '10px',
  border: '1px solid rgba(12,23,24,0.12)',
  background: '#FFFFFF',
  color: '#0C1718',
  outline: 'none',
  width: '100%',
}

const labelStyle: CSSProperties = {
  display: 'block',
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '11.5px',
  fontWeight: 600,
  color: 'rgba(12,23,24,0.50)',
  marginBottom: '6px',
  letterSpacing: '0.02em',
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    id: '',
    name: '',
    email: '',
    company: '',
    eoriNumber: '',
    signature: null,
    memberSince: new Date().toISOString(),
    totalDeclarations: 0,
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    // Load from localStorage
    const stored = localStorage.getItem('techport_user')
    if (stored) {
      try {
        const user = JSON.parse(stored)
        setProfile((prev) => ({
          ...prev,
          ...user,
          company: user.company || '',
          eoriNumber: user.eoriNumber || '',
          signature: user.signature || null,
          memberSince: user.memberSince || user.createdAt || new Date().toISOString(),
          totalDeclarations: user.totalDeclarations || 0,
        }))
      } catch {
        // ignore
      }
    }

    // Try fetching from API
    fetchProfile()
  }, [])

  async function fetchProfile() {
    try {
      const res = await fetch('/api/profile')
      if (res.ok) {
        const data = await res.json()
        setProfile((prev) => ({ ...prev, ...data }))
      }
    } catch {
      // Use localStorage data
    }
  }

  async function handleSave() {
    setSaving(true)
    setSaved(false)
    try {
      // Save to localStorage
      localStorage.setItem('techport_user', JSON.stringify({
        id: profile.id,
        name: profile.name,
        email: profile.email,
        company: profile.company,
        eoriNumber: profile.eoriNumber,
        signature: profile.signature,
        memberSince: profile.memberSince,
      }))

      // Try API save
      await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })

      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {
      // Saved to localStorage at least
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } finally {
      setSaving(false)
    }
  }

  const updateField = (key: keyof UserProfile, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }))
    setSaved(false)
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '32px' }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: '24px',
            fontWeight: 700,
            color: '#0C1718',
            margin: 0,
          }}
        >
          Profile
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '14px',
            color: 'rgba(12,23,24,0.50)',
            marginTop: '4px',
          }}
        >
          Manage your account details and signature.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '28px', alignItems: 'start' }}>
        {/* Left column: form */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(12,23,24,0.07)',
            padding: '32px',
            boxShadow: '0 2px 12px rgba(12,23,24,0.04)',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display), sans-serif',
              fontSize: '16px',
              fontWeight: 600,
              color: '#0C1718',
              marginBottom: '24px',
            }}
          >
            Personal Information
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => updateField('name', e.target.value)}
                style={inputStyle}
                placeholder="Your full name"
              />
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => updateField('email', e.target.value)}
                style={inputStyle}
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label style={labelStyle}>Company</label>
              <input
                type="text"
                value={profile.company}
                onChange={(e) => updateField('company', e.target.value)}
                style={inputStyle}
                placeholder="Company name"
              />
            </div>
            <div>
              <label style={labelStyle}>EORI Number</label>
              <input
                type="text"
                value={profile.eoriNumber}
                onChange={(e) => updateField('eoriNumber', e.target.value)}
                style={inputStyle}
                placeholder="GB123456789000"
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px' }}>
            <button
              onClick={handleSave}
              disabled={saving}
              style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                fontWeight: 600,
                color: '#ECF0F2',
                background: '#0C1718',
                padding: '10px 28px',
                borderRadius: '10px',
                border: 'none',
                cursor: saving ? 'not-allowed' : 'pointer',
                opacity: saving ? 0.6 : 1,
              }}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            {saved && (
              <span
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#16A34A',
                }}
              >
                Changes saved
              </span>
            )}
          </div>

          {/* Signature section */}
          <div style={{ marginTop: '36px', paddingTop: '28px', borderTop: '1px solid rgba(12,23,24,0.06)' }}>
            <h2
              style={{
                fontFamily: 'var(--font-display), sans-serif',
                fontSize: '16px',
                fontWeight: 600,
                color: '#0C1718',
                marginBottom: '18px',
              }}
            >
              Signature
            </h2>
            <SignaturePad
              onSave={(dataUrl) => {
                setProfile((prev) => ({ ...prev, signature: dataUrl }))
                setSaved(false)
              }}
              savedSignature={profile.signature}
              label="Your signature for declarations"
            />
          </div>
        </motion.div>

        {/* Right column: account info */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(12,23,24,0.07)',
            padding: '28px',
            boxShadow: '0 2px 12px rgba(12,23,24,0.04)',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display), sans-serif',
              fontSize: '16px',
              fontWeight: 600,
              color: '#0C1718',
              marginBottom: '20px',
            }}
          >
            Account
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11.5px', fontWeight: 600, color: 'rgba(12,23,24,0.40)', marginBottom: '4px' }}>
                Member Since
              </div>
              <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '14px', color: '#0C1718' }}>
                {new Date(profile.memberSince).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11.5px', fontWeight: 600, color: 'rgba(12,23,24,0.40)', marginBottom: '4px' }}>
                Total Declarations
              </div>
              <div style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '28px', fontWeight: 700, color: '#0C1718' }}>
                {profile.totalDeclarations}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11.5px', fontWeight: 600, color: 'rgba(12,23,24,0.40)', marginBottom: '4px' }}>
                Account ID
              </div>
              <div style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '12px', color: 'rgba(12,23,24,0.55)' }}>
                {profile.id || '--'}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: '24px',
              padding: '14px 16px',
              borderRadius: '10px',
              background: 'rgba(31,138,142,0.05)',
              border: '1px solid rgba(31,138,142,0.12)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12px', fontWeight: 600, color: '#1F8A8E', marginBottom: '4px' }}>
              HMRC Recognised
            </div>
            <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11.5px', color: 'rgba(12,23,24,0.50)' }}>
              Techport is a member of the HMRC Software Developer Programme for CDS.
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
