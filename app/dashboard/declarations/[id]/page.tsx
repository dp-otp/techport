'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { StatusBadge } from '@/components/dashboard/StatusBadge'

type Tab = 'details' | 'documents' | 'compliance' | 'xml' | 'audit'

interface DeclarationData {
  id: string
  reference: string
  type: string
  status: 'draft' | 'validating' | 'validated' | 'submitted' | 'accepted' | 'rejected'
  date: string
  fields: Record<string, string>
  complianceScore: number | null
  complianceChecks: { check: string; pass: boolean }[]
  xml: string
  documents: { name: string; url: string; uploadedAt: string }[]
  auditLog: { action: string; timestamp: string; user: string; detail: string }[]
}

const tabStyle = (active: boolean) => ({
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '13px',
  fontWeight: active ? 600 : 400,
  color: active ? '#1F8A8E' : 'rgba(12,23,24,0.50)',
  background: 'none',
  border: 'none',
  borderBottom: active ? '2px solid #1F8A8E' : '2px solid transparent',
  padding: '10px 18px',
  cursor: 'pointer',
  transition: 'color 0.15s',
})

const sectionTitle = {
  fontFamily: 'var(--font-display), sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  color: '#0C1718',
  marginBottom: '12px',
  paddingBottom: '8px',
  borderBottom: '1px solid rgba(12,23,24,0.06)',
}

const fieldRow = {
  display: 'grid',
  gridTemplateColumns: '180px 1fr',
  gap: '6px 16px',
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '13px',
  padding: '4px 0',
}

export default function DeclarationDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [data, setData] = useState<DeclarationData | null>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<Tab>('details')

  const id = params?.id as string

  useEffect(() => {
    if (!id) return
    fetchDeclaration()
  }, [id])

  async function fetchDeclaration() {
    try {
      const res = await fetch(`/api/declarations/${id}`)
      if (res.ok) {
        const raw = await res.json()
        setData({
          id: raw.id,
          reference: raw.reference || raw.id,
          type: raw.type || 'H1',
          status: raw.status || 'draft',
          date: raw.date || raw.createdAt || new Date().toISOString(),
          fields: raw.fields || {},
          complianceScore: raw.complianceScore ?? null,
          complianceChecks: raw.complianceChecks || [],
          xml: raw.xml || '',
          documents: raw.documents || [],
          auditLog: raw.auditLog || [],
        })
      }
    } catch {
      // Show empty state
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this declaration?')) return
    try {
      await fetch(`/api/declarations/${id}`, { method: 'DELETE' })
      router.push('/dashboard/declarations')
    } catch {
      alert('Failed to delete.')
    }
  }

  function downloadXml() {
    if (!data?.xml) return
    const blob = new Blob([data.xml], { type: 'application/xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${data.reference || id}-declaration.xml`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', fontFamily: 'var(--font-sans), sans-serif', color: 'rgba(12,23,24,0.35)', fontSize: '14px' }}>
        Loading declaration...
      </div>
    )
  }

  if (!data) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', fontFamily: 'var(--font-sans), sans-serif', color: 'rgba(12,23,24,0.35)', fontSize: '14px' }}>
        Declaration not found.
      </div>
    )
  }

  /* ------------------------------------------------------------------ */
  /*  Detail Tabs                                                       */
  /* ------------------------------------------------------------------ */

  const FIELD_SECTIONS = [
    { title: 'Trader Details', keys: ['declarantName', 'declarantEORI', 'importerName', 'importerEORI', 'exporterName', 'exporterAddress', 'representativeName', 'representativeEORI'] },
    { title: 'Goods', keys: ['commodityCode', 'goodsDescription', 'grossMass', 'netMass', 'supplementaryUnits', 'numberOfPackages', 'packageType'] },
    { title: 'Origin / Destination', keys: ['countryOfOrigin', 'countryOfDestination', 'countryOfDispatch', 'countryOfPreferentialOrigin', 'regionOfDestination'] },
    { title: 'Transport', keys: ['modeOfTransportAtBorder', 'modeOfTransportInland', 'transportId', 'containerNumber', 'placeOfLoading', 'placeOfUnloading', 'locationOfGoods'] },
    { title: 'Values', keys: ['invoiceAmount', 'invoiceCurrency', 'statisticalValue', 'customsValue', 'exchangeRate', 'freightCharges', 'insuranceCharges'] },
    { title: 'Procedures', keys: ['requestedProcedure', 'previousProcedure', 'additionalProcedure', 'cpcCode'] },
  ]

  const DetailsTab = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {FIELD_SECTIONS.map((section) => (
        <div key={section.title}>
          <h4 style={sectionTitle}>{section.title}</h4>
          <div>
            {section.keys.map((key) => (
              <div key={key} style={fieldRow}>
                <span style={{ color: 'rgba(12,23,24,0.45)', fontWeight: 500 }}>
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}
                </span>
                <span style={{ color: '#0C1718' }}>
                  {data.fields[key] || '--'}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  const DocumentsTab = () => (
    <div>
      {data.documents.length === 0 ? (
        <div style={{ padding: '48px', textAlign: 'center', fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'rgba(12,23,24,0.30)' }}>
          No documents attached to this declaration.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {data.documents.map((doc, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                borderRadius: '10px',
                background: '#FFFFFF',
                border: '1px solid rgba(12,23,24,0.08)',
              }}
            >
              <div>
                <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', fontWeight: 500, color: '#0C1718' }}>
                  {doc.name}
                </span>
                <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px', color: 'rgba(12,23,24,0.35)', marginLeft: '12px' }}>
                  {new Date(doc.uploadedAt).toLocaleDateString('en-GB')}
                </span>
              </div>
              <a
                href={doc.url}
                download
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#1F8A8E',
                  textDecoration: 'none',
                }}
              >
                Download
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const ComplianceTab = () => (
    <div>
      {data.complianceChecks.length === 0 ? (
        <div style={{ padding: '48px', textAlign: 'center', fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'rgba(12,23,24,0.30)' }}>
          No compliance check has been run for this declaration.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {data.complianceChecks.map((r, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: '8px',
                background: r.pass ? 'rgba(34,197,94,0.04)' : 'rgba(239,68,68,0.04)',
                border: `1px solid ${r.pass ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)'}`,
              }}
            >
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 700,
                  background: r.pass ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                  color: r.pass ? '#16A34A' : '#DC2626',
                  flexShrink: 0,
                }}
              >
                {r.pass ? '✓' : '✗'}
              </span>
              <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: r.pass ? '#0C1718' : '#DC2626' }}>
                {r.check}
              </span>
            </div>
          ))}
          {data.complianceScore !== null && (
            <div
              style={{
                marginTop: '12px',
                padding: '12px 16px',
                borderRadius: '10px',
                background: 'rgba(31,138,142,0.06)',
                border: '1px solid rgba(31,138,142,0.15)',
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                fontWeight: 600,
                color: '#1F8A8E',
              }}
            >
              Overall Compliance Score: {data.complianceScore}%
            </div>
          )}
        </div>
      )}
    </div>
  )

  const XmlTab = () => (
    <div>
      {!data.xml ? (
        <div style={{ padding: '48px', textAlign: 'center', fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'rgba(12,23,24,0.30)' }}>
          XML has not been generated for this declaration.
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' }}>
            <button
              onClick={() => navigator.clipboard.writeText(data.xml)}
              style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '12px',
                fontWeight: 600,
                color: '#1F8A8E',
                background: 'rgba(31,138,142,0.08)',
                border: '1px solid rgba(31,138,142,0.20)',
                borderRadius: '8px',
                padding: '6px 14px',
                cursor: 'pointer',
              }}
            >
              Copy XML
            </button>
          </div>
          <pre
            style={{
              fontFamily: 'var(--font-mono), monospace',
              fontSize: '11.5px',
              lineHeight: 1.6,
              color: '#0C1718',
              background: '#F7F9FA',
              padding: '20px',
              borderRadius: '10px',
              border: '1px solid rgba(12,23,24,0.06)',
              overflow: 'auto',
              maxHeight: '500px',
              whiteSpace: 'pre-wrap',
              margin: 0,
            }}
          >
            {data.xml}
          </pre>
        </div>
      )}
    </div>
  )

  const AuditTab = () => (
    <div>
      {data.auditLog.length === 0 ? (
        <div style={{ padding: '48px', textAlign: 'center', fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'rgba(12,23,24,0.30)' }}>
          No audit history available.
        </div>
      ) : (
        <div style={{ position: 'relative', paddingLeft: '24px' }}>
          {/* Timeline line */}
          <div
            style={{
              position: 'absolute',
              left: '8px',
              top: '8px',
              bottom: '8px',
              width: '2px',
              background: 'rgba(12,23,24,0.08)',
            }}
          />
          {data.auditLog.map((entry, i) => (
            <div
              key={i}
              style={{
                position: 'relative',
                paddingBottom: '24px',
              }}
            >
              {/* Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '-20px',
                  top: '4px',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#1F8A8E',
                  border: '2px solid #ECF0F2',
                }}
              />
              <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', fontWeight: 600, color: '#0C1718', marginBottom: '2px' }}>
                {entry.action}
              </div>
              <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12px', color: 'rgba(12,23,24,0.45)', marginBottom: '4px' }}>
                {new Date(entry.timestamp).toLocaleString('en-GB')} — {entry.user}
              </div>
              {entry.detail && (
                <div style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12px', color: 'rgba(12,23,24,0.55)' }}>
                  {entry.detail}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const TAB_MAP: Record<Tab, () => JSX.Element> = {
    details: DetailsTab,
    documents: DocumentsTab,
    compliance: ComplianceTab,
    xml: XmlTab,
    audit: AuditTab,
  }

  const ActiveTab = TAB_MAP[tab]

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '28px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => router.push('/dashboard/declarations')}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '13px',
              color: 'rgba(12,23,24,0.45)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            &larr; Back
          </button>
          <div>
            <h1
              style={{
                fontFamily: 'var(--font-display), sans-serif',
                fontSize: '22px',
                fontWeight: 700,
                color: '#0C1718',
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '18px' }}>{data.reference}</span>
              <StatusBadge status={data.status} />
            </h1>
            <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'rgba(12,23,24,0.45)', marginTop: '4px' }}>
              {data.type} Declaration — {new Date(data.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => router.push(`/dashboard/declarations/new?edit=${id}`)}
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: '12px',
              fontWeight: 600,
              color: '#0C1718',
              background: 'transparent',
              border: '1px solid rgba(12,23,24,0.12)',
              borderRadius: '8px',
              padding: '8px 16px',
              cursor: 'pointer',
            }}
          >
            Edit
          </button>
          <button onClick={handleDelete} style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '12px',
            fontWeight: 600,
            color: '#DC2626',
            background: 'rgba(239,68,68,0.06)',
            border: '1px solid rgba(239,68,68,0.16)',
            borderRadius: '8px',
            padding: '8px 16px',
            cursor: 'pointer',
          }}>
            Delete
          </button>
          <button onClick={downloadXml} style={{
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '12px',
            fontWeight: 600,
            color: '#ECF0F2',
            background: '#0C1718',
            border: 'none',
            borderRadius: '8px',
            padding: '8px 16px',
            cursor: 'pointer',
          }}>
            Download XML
          </button>
        </div>
      </motion.div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid rgba(12,23,24,0.08)',
          marginBottom: '24px',
        }}
      >
        {(['details', 'documents', 'compliance', 'xml', 'audit'] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} style={tabStyle(tab === t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
            {t === 'audit' ? ' Log' : ''}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{
          background: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid rgba(12,23,24,0.07)',
          padding: '28px',
          boxShadow: '0 2px 12px rgba(12,23,24,0.04)',
        }}
      >
        <ActiveTab />
      </motion.div>
    </div>
  )
}
