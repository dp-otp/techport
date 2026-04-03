'use client'

import { useRef, useState, useCallback } from 'react'
import SignatureCanvas from 'react-signature-canvas'

interface SignaturePadProps {
  onSave?: (dataUrl: string) => void
  width?: number
  height?: number
  penColor?: string
  backgroundColor?: string
  label?: string
  savedSignature?: string | null
}

export function SignaturePad({
  onSave,
  width = 500,
  height = 200,
  penColor = '#0C1718',
  backgroundColor = '#FFFFFF',
  label = 'Draw your signature',
  savedSignature,
}: SignaturePadProps) {
  const sigRef = useRef<SignatureCanvas>(null)
  const [isEmpty, setIsEmpty] = useState(true)
  const [saved, setSaved] = useState(false)

  const handleClear = useCallback(() => {
    sigRef.current?.clear()
    setIsEmpty(true)
    setSaved(false)
  }, [])

  const handleSave = useCallback(() => {
    if (sigRef.current && !sigRef.current.isEmpty()) {
      const dataUrl = sigRef.current.getTrimmedCanvas().toDataURL('image/png')
      onSave?.(dataUrl)
      setSaved(true)
    }
  }, [onSave])

  const handleEnd = useCallback(() => {
    setIsEmpty(sigRef.current?.isEmpty() ?? true)
    setSaved(false)
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <label style={{
        fontFamily: 'var(--font-sans), sans-serif',
        fontSize: '13px',
        fontWeight: 600,
        color: 'rgba(12,23,24,0.60)',
        letterSpacing: '0.02em',
      }}>
        {label}
      </label>

      {savedSignature && !sigRef.current ? (
        <div style={{
          border: '1px solid rgba(12,23,24,0.10)',
          borderRadius: '12px',
          padding: '16px',
          background: '#FAFBFC',
          textAlign: 'center',
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={savedSignature}
            alt="Saved signature"
            style={{ maxWidth: '100%', maxHeight: `${height - 32}px` }}
          />
          <p style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '11px',
            color: 'rgba(12,23,24,0.35)',
            marginTop: '8px',
          }}>
            Saved signature — click Clear to draw a new one
          </p>
        </div>
      ) : null}

      <div style={{
        border: '2px dashed rgba(12,23,24,0.12)',
        borderRadius: '12px',
        overflow: 'hidden',
        background: backgroundColor,
        cursor: 'crosshair',
        position: 'relative',
      }}>
        <SignatureCanvas
          ref={sigRef}
          penColor={penColor}
          canvasProps={{
            width,
            height,
            style: { width: '100%', height: `${height}px`, display: 'block' },
          }}
          backgroundColor={backgroundColor}
          onEnd={handleEnd}
        />

        {isEmpty && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <span style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '14px',
              color: 'rgba(12,23,24,0.20)',
            }}>
              Sign here
            </span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={handleClear}
          style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '13px',
            fontWeight: 600,
            padding: '8px 20px',
            borderRadius: '8px',
            border: '1px solid rgba(12,23,24,0.12)',
            background: 'transparent',
            color: 'rgba(12,23,24,0.50)',
            cursor: 'pointer',
          }}
        >
          Clear
        </button>
        <button
          onClick={handleSave}
          disabled={isEmpty}
          style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '13px',
            fontWeight: 600,
            padding: '8px 20px',
            borderRadius: '8px',
            border: 'none',
            background: isEmpty ? 'rgba(12,23,24,0.08)' : '#0C1718',
            color: isEmpty ? 'rgba(12,23,24,0.30)' : '#ECF0F2',
            cursor: isEmpty ? 'not-allowed' : 'pointer',
          }}
        >
          {saved ? 'Saved' : 'Save signature'}
        </button>
      </div>
    </div>
  )
}
