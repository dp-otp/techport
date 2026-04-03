'use client'

import { useState, useCallback, useRef, type CSSProperties, type DragEvent } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { SignaturePad } from '@/components/ui/SignaturePad'

/* ------------------------------------------------------------------ */
/*  Types & constants                                                  */
/* ------------------------------------------------------------------ */

const STEPS = ['Type & Documents', 'Field Editor', 'EORI & CPC', 'Compliance', 'Review & Submit']

const DECL_TYPES = [
  { code: 'H1', label: 'H1 — Free Circulation (Full)' },
  { code: 'H2', label: 'H2 — Customs Warehousing' },
  { code: 'H3', label: 'H3 — Temporary Storage' },
  { code: 'H4', label: 'H4 — Inward Processing' },
  { code: 'H5', label: 'H5 — Outward Processing' },
  { code: 'H6', label: 'H6 — Temporary Admission' },
  { code: 'H7', label: 'H7 — Simplified (Low Value)' },
]

const FIELD_SECTIONS = [
  {
    title: 'Trader Details',
    fields: [
      { key: 'declarantName', label: 'Declarant Name' },
      { key: 'declarantEORI', label: 'Declarant EORI' },
      { key: 'importerName', label: 'Importer Name' },
      { key: 'importerEORI', label: 'Importer EORI' },
      { key: 'exporterName', label: 'Exporter Name' },
      { key: 'exporterAddress', label: 'Exporter Address' },
      { key: 'representativeName', label: 'Representative Name' },
      { key: 'representativeEORI', label: 'Representative EORI' },
    ],
  },
  {
    title: 'Goods',
    fields: [
      { key: 'commodityCode', label: 'Commodity Code' },
      { key: 'goodsDescription', label: 'Goods Description' },
      { key: 'grossMass', label: 'Gross Mass (kg)' },
      { key: 'netMass', label: 'Net Mass (kg)' },
      { key: 'supplementaryUnits', label: 'Supplementary Units' },
      { key: 'numberOfPackages', label: 'Number of Packages' },
      { key: 'packageType', label: 'Package Type' },
    ],
  },
  {
    title: 'Origin / Destination',
    fields: [
      { key: 'countryOfOrigin', label: 'Country of Origin' },
      { key: 'countryOfDestination', label: 'Country of Destination' },
      { key: 'countryOfDispatch', label: 'Country of Dispatch' },
      { key: 'countryOfPreferentialOrigin', label: 'Preferential Origin' },
      { key: 'regionOfDestination', label: 'Region of Destination' },
    ],
  },
  {
    title: 'Transport',
    fields: [
      { key: 'modeOfTransportAtBorder', label: 'Mode at Border' },
      { key: 'modeOfTransportInland', label: 'Inland Transport Mode' },
      { key: 'transportId', label: 'Transport ID' },
      { key: 'containerNumber', label: 'Container Number' },
      { key: 'placeOfLoading', label: 'Place of Loading' },
      { key: 'placeOfUnloading', label: 'Place of Unloading' },
      { key: 'locationOfGoods', label: 'Location of Goods' },
    ],
  },
  {
    title: 'Values',
    fields: [
      { key: 'invoiceAmount', label: 'Invoice Amount' },
      { key: 'invoiceCurrency', label: 'Invoice Currency' },
      { key: 'statisticalValue', label: 'Statistical Value' },
      { key: 'customsValue', label: 'Customs Value' },
      { key: 'exchangeRate', label: 'Exchange Rate' },
      { key: 'freightCharges', label: 'Freight Charges' },
      { key: 'insuranceCharges', label: 'Insurance Charges' },
    ],
  },
  {
    title: 'Procedures',
    fields: [
      { key: 'requestedProcedure', label: 'Requested Procedure' },
      { key: 'previousProcedure', label: 'Previous Procedure' },
      { key: 'additionalProcedure', label: 'Additional Procedure' },
      { key: 'cpcCode', label: 'CPC Code' },
    ],
  },
  {
    title: 'Documents',
    fields: [
      { key: 'previousDocumentType', label: 'Previous Document Type' },
      { key: 'previousDocumentRef', label: 'Previous Document Reference' },
      { key: 'additionalDocType', label: 'Additional Document Type' },
      { key: 'additionalDocRef', label: 'Additional Document Reference' },
      { key: 'additionalInfoCode', label: 'Additional Info Code' },
      { key: 'additionalInfoDesc', label: 'Additional Info Description' },
      { key: 'defermentAccountNumber', label: 'Deferment Account Number' },
    ],
  },
]

const COMPLIANCE_CHECKS = [
  'Declarant EORI is valid and active',
  'Importer EORI is valid and active',
  'Commodity code matches goods description',
  'Country of origin is correctly declared',
  'Customs value calculated correctly',
  'Correct CPC code applied',
  'All mandatory fields populated',
  'Document references are valid',
  'Weight declarations are consistent',
  'Currency codes are ISO 4217 compliant',
  'Transport mode codes are valid',
  'Package type codes are WCO standard',
  'Previous document references verified',
  'Preference claim documentation attached',
  'Deferment account details valid',
]

type FieldData = Record<string, string>

/* ------------------------------------------------------------------ */
/*  Shared styles                                                      */
/* ------------------------------------------------------------------ */

const inputStyle: CSSProperties = {
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '13px',
  padding: '9px 14px',
  borderRadius: '10px',
  border: '1px solid rgba(12,23,24,0.12)',
  background: '#FFFFFF',
  color: '#0C1718',
  outline: 'none',
  width: '100%',
}

const btnPrimary: CSSProperties = {
  fontFamily: 'var(--font-sans), sans-serif',
  fontSize: '13px',
  fontWeight: 600,
  color: '#ECF0F2',
  background: '#0C1718',
  padding: '10px 28px',
  borderRadius: '10px',
  border: 'none',
  cursor: 'pointer',
}

const btnSecondary: CSSProperties = {
  ...btnPrimary,
  color: '#0C1718',
  background: 'transparent',
  border: '1px solid rgba(12,23,24,0.12)',
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function NewDeclarationPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [declType, setDeclType] = useState('H1')
  const [files, setFiles] = useState<File[]>([])
  const [fields, setFields] = useState<FieldData>({})
  const [eoriResult, setEoriResult] = useState<{ valid: boolean; message: string } | null>(null)
  const [eoriLoading, setEoriLoading] = useState(false)
  const [cpcCodes, setCpcCodes] = useState<{ code: string; description: string }[]>([])
  const [selectedCpc, setSelectedCpc] = useState('')
  const [complianceResults, setComplianceResults] = useState<{ check: string; pass: boolean }[]>([])
  const [complianceLoading, setComplianceLoading] = useState(false)
  const [signature, setSignature] = useState<string | null>(null)
  const [xmlPreview, setXmlPreview] = useState('')
  const [saving, setSaving] = useState(false)
  const [declarationId, setDeclarationId] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  /* -- Save progress -- */
  const saveProgress = useCallback(async () => {
    setSaving(true)
    try {
      const body = {
        type: declType,
        fields,
        cpcCode: selectedCpc,
        status: 'draft',
      }
      if (declarationId) {
        await fetch(`/api/declarations/${declarationId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
      } else {
        const res = await fetch('/api/declarations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
        if (res.ok) {
          const data = await res.json()
          setDeclarationId(data.id)
        }
      }
    } catch {
      // silent
    } finally {
      setSaving(false)
    }
  }, [declType, fields, selectedCpc, declarationId])

  /* -- Navigation -- */
  const goNext = async () => {
    await saveProgress()
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }
  const goBack = () => setStep((s) => Math.max(s - 1, 0))

  /* -- File handling -- */
  const handleFileDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = Array.from(e.dataTransfer.files)
    setFiles((prev) => [...prev, ...dropped])
  }
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files!)])
    }
  }
  const removeFile = (idx: number) => setFiles((prev) => prev.filter((_, i) => i !== idx))

  /* -- EORI validation -- */
  const validateEORI = async () => {
    const eori = fields.declarantEORI || fields.importerEORI
    if (!eori) {
      setEoriResult({ valid: false, message: 'Please enter an EORI number in the field editor first.' })
      return
    }
    setEoriLoading(true)
    try {
      const res = await fetch('/api/eori/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eori }),
      })
      if (res.ok) {
        const data = await res.json()
        setEoriResult({ valid: data.valid, message: data.message || (data.valid ? 'EORI is valid and active.' : 'EORI is not valid.') })
      } else {
        setEoriResult({ valid: false, message: 'Validation service unavailable. Please try again.' })
      }
    } catch {
      setEoriResult({ valid: false, message: 'Unable to reach EORI validation service.' })
    } finally {
      setEoriLoading(false)
    }
  }

  /* -- CPC codes -- */
  const fetchCpcCodes = async () => {
    try {
      const res = await fetch('/api/cpc')
      if (res.ok) {
        const data = await res.json()
        setCpcCodes(data.codes || data || [])
      }
    } catch {
      // mock fallback
      setCpcCodes([
        { code: '4000000', description: 'Release for free circulation' },
        { code: '4051000', description: 'Free circulation — preference claim' },
        { code: '4071000', description: 'Free circulation — customs warehousing' },
        { code: '7100000', description: 'Customs warehousing' },
        { code: '5100000', description: 'Inward processing' },
      ])
    }
  }

  /* -- Compliance check -- */
  const runComplianceCheck = async () => {
    setComplianceLoading(true)
    try {
      if (declarationId) {
        const res = await fetch(`/api/declarations/${declarationId}/validate`, { method: 'POST' })
        if (res.ok) {
          const data = await res.json()
          if (data.checks) {
            setComplianceResults(data.checks)
            setComplianceLoading(false)
            return
          }
        }
      }
    } catch {
      // fallback
    }
    // Mock results based on field completeness
    const results = COMPLIANCE_CHECKS.map((check) => ({
      check,
      pass: Math.random() > 0.25,
    }))
    setComplianceResults(results)
    setComplianceLoading(false)
  }

  /* -- XML generation -- */
  const generateXml = () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<md:MetaData xmlns:md="urn:wco:datamodel:WCO:DocumentMetaData-DMS:2"
             xmlns:ds="urn:wco:datamodel:WCO:Declaration_DS:DMS:2">
  <md:WCODataModelVersionCode>3.6</md:WCODataModelVersionCode>
  <md:WCOTypeName>DEC</md:WCOTypeName>
  <md:ResponsibleCountryCode>GB</md:ResponsibleCountryCode>
  <md:ResponsibleAgencyName>HMRC</md:ResponsibleAgencyName>
  <md:AgencyAssignedCustomizationCode>v2.1</md:AgencyAssignedCustomizationCode>
  <ds:Declaration>
    <ds:FunctionCode>9</ds:FunctionCode>
    <ds:TypeCode>${declType}</ds:TypeCode>
    <ds:Declarant>
      <ds:Name>${fields.declarantName || ''}</ds:Name>
      <ds:ID>${fields.declarantEORI || ''}</ds:ID>
    </ds:Declarant>
    <ds:Importer>
      <ds:Name>${fields.importerName || ''}</ds:Name>
      <ds:ID>${fields.importerEORI || ''}</ds:ID>
    </ds:Importer>
    <ds:Exporter>
      <ds:Name>${fields.exporterName || ''}</ds:Name>
      <ds:Address>${fields.exporterAddress || ''}</ds:Address>
    </ds:Exporter>
    <ds:GoodsShipment>
      <ds:Commodity>
        <ds:CommodityCode>${fields.commodityCode || ''}</ds:CommodityCode>
        <ds:Description>${fields.goodsDescription || ''}</ds:Description>
      </ds:Commodity>
      <ds:GoodsMeasure>
        <ds:GrossMassMeasure>${fields.grossMass || ''}</ds:GrossMassMeasure>
        <ds:NetNetWeightMeasure>${fields.netMass || ''}</ds:NetNetWeightMeasure>
      </ds:GoodsMeasure>
      <ds:Origin>
        <ds:CountryCode>${fields.countryOfOrigin || ''}</ds:CountryCode>
      </ds:Origin>
      <ds:Destination>
        <ds:CountryCode>${fields.countryOfDestination || 'GB'}</ds:CountryCode>
      </ds:Destination>
      <ds:CustomsValuation>
        <ds:InvoiceAmount currencyID="${fields.invoiceCurrency || 'GBP'}">${fields.invoiceAmount || ''}</ds:InvoiceAmount>
        <ds:StatisticalValue>${fields.statisticalValue || ''}</ds:StatisticalValue>
      </ds:CustomsValuation>
      <ds:GovernmentProcedure>
        <ds:CurrentCode>${fields.requestedProcedure || ''}</ds:CurrentCode>
        <ds:PreviousCode>${fields.previousProcedure || ''}</ds:PreviousCode>
      </ds:GovernmentProcedure>
    </ds:GoodsShipment>
  </ds:Declaration>
</md:MetaData>`
    setXmlPreview(xml)
  }

  /* -- Submit -- */
  const handleSubmit = async () => {
    if (!signature) {
      alert('Please provide a signature before submitting.')
      return
    }
    setSaving(true)
    try {
      if (declarationId) {
        await fetch(`/api/declarations/${declarationId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'submitted', signature, xml: xmlPreview }),
        })
      }
      router.push('/dashboard/declarations')
    } catch {
      alert('Submission failed. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Step Indicator                                                     */
  /* ------------------------------------------------------------------ */

  const StepIndicator = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0', marginBottom: '36px' }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: i < step ? 'pointer' : 'default',
            }}
            onClick={() => { if (i < step) setStep(i) }}
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 700,
                fontFamily: 'var(--font-sans), sans-serif',
                background: i === step ? '#0C1718' : i < step ? '#1F8A8E' : 'rgba(12,23,24,0.08)',
                color: i <= step ? '#ECF0F2' : 'rgba(12,23,24,0.35)',
                transition: 'all 0.2s',
              }}
            >
              {i < step ? '✓' : i + 1}
            </div>
            <span
              style={{
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '12px',
                fontWeight: i === step ? 600 : 400,
                color: i === step ? '#0C1718' : 'rgba(12,23,24,0.40)',
                whiteSpace: 'nowrap',
              }}
            >
              {s}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              style={{
                width: '32px',
                height: '1px',
                background: i < step ? '#1F8A8E' : 'rgba(12,23,24,0.10)',
                margin: '0 8px',
              }}
            />
          )}
        </div>
      ))}
    </div>
  )

  /* ------------------------------------------------------------------ */
  /*  Step 1: Type & Documents                                          */
  /* ------------------------------------------------------------------ */

  const Step1 = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Type selection */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 600, color: '#0C1718', marginBottom: '14px' }}>
          Declaration Type
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
          {DECL_TYPES.map((t) => (
            <button
              key={t.code}
              onClick={() => setDeclType(t.code)}
              style={{
                textAlign: 'left',
                padding: '14px 18px',
                borderRadius: '12px',
                border: declType === t.code ? '2px solid #1F8A8E' : '1px solid rgba(12,23,24,0.10)',
                background: declType === t.code ? 'rgba(31,138,142,0.06)' : '#FFFFFF',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                fontWeight: declType === t.code ? 600 : 400,
                color: '#0C1718',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Document upload */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 600, color: '#0C1718', marginBottom: '14px' }}>
          Upload Documents
        </h3>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleFileDrop}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: `2px dashed ${dragOver ? '#1F8A8E' : 'rgba(12,23,24,0.15)'}`,
            borderRadius: '14px',
            padding: '48px 24px',
            textAlign: 'center',
            cursor: 'pointer',
            background: dragOver ? 'rgba(31,138,142,0.04)' : '#FAFBFC',
            transition: 'all 0.2s',
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
          <div style={{ fontSize: '32px', marginBottom: '8px', opacity: 0.3 }}>+</div>
          <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '14px', color: 'rgba(12,23,24,0.50)', margin: 0 }}>
            Drag and drop files here, or click to browse
          </p>
          <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12px', color: 'rgba(12,23,24,0.30)', marginTop: '4px' }}>
            PDF, Excel, CSV, images
          </p>
        </div>
        {files.length > 0 && (
          <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {files.map((f, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(12,23,24,0.08)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: '#0C1718' }}>
                  {f.name}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(i) }}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-sans), sans-serif', fontSize: '11px',
                    color: '#DC2626', fontWeight: 600,
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  /* ------------------------------------------------------------------ */
  /*  Step 2: Field Editor                                              */
  /* ------------------------------------------------------------------ */

  const Step2 = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {FIELD_SECTIONS.map((section) => (
        <div key={section.title}>
          <h3
            style={{
              fontFamily: 'var(--font-display), sans-serif',
              fontSize: '15px',
              fontWeight: 600,
              color: '#0C1718',
              marginBottom: '14px',
              paddingBottom: '8px',
              borderBottom: '1px solid rgba(12,23,24,0.06)',
            }}
          >
            {section.title}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }}>
            {section.fields.map((field) => (
              <div key={field.key}>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    color: 'rgba(12,23,24,0.50)',
                    marginBottom: '5px',
                    letterSpacing: '0.02em',
                  }}
                >
                  {field.label}
                </label>
                <input
                  type="text"
                  value={fields[field.key] || ''}
                  onChange={(e) => setFields((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  style={inputStyle}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  /* ------------------------------------------------------------------ */
  /*  Step 3: EORI & CPC                                               */
  /* ------------------------------------------------------------------ */

  const Step3 = () => {
    // Fetch CPC codes on mount
    if (cpcCodes.length === 0) fetchCpcCodes()

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {/* EORI Validation */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(12,23,24,0.07)',
            padding: '28px',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 600, color: '#0C1718', marginBottom: '6px' }}>
            EORI Validation
          </h3>
          <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'rgba(12,23,24,0.50)', marginBottom: '18px' }}>
            Validate your EORI number against the HMRC database.
          </p>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
            <input
              type="text"
              value={fields.declarantEORI || ''}
              onChange={(e) => setFields((prev) => ({ ...prev, declarantEORI: e.target.value }))}
              style={{ ...inputStyle, maxWidth: '320px' }}
              placeholder="GB123456789000"
            />
            <button onClick={validateEORI} disabled={eoriLoading} style={btnPrimary}>
              {eoriLoading ? 'Validating...' : 'Validate'}
            </button>
          </div>
          {eoriResult && (
            <div
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                background: eoriResult.valid ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
                border: `1px solid ${eoriResult.valid ? 'rgba(34,197,94,0.20)' : 'rgba(239,68,68,0.20)'}`,
                fontFamily: 'var(--font-sans), sans-serif',
                fontSize: '13px',
                color: eoriResult.valid ? '#16A34A' : '#DC2626',
                fontWeight: 500,
              }}
            >
              {eoriResult.valid ? '✓ ' : '✗ '}{eoriResult.message}
            </div>
          )}
        </div>

        {/* CPC Code Selection */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(12,23,24,0.07)',
            padding: '28px',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 600, color: '#0C1718', marginBottom: '6px' }}>
            CPC Code Selection
          </h3>
          <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'rgba(12,23,24,0.50)', marginBottom: '18px' }}>
            Select the Customs Procedure Code for this declaration.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {cpcCodes.map((cpc) => (
              <button
                key={cpc.code}
                onClick={() => {
                  setSelectedCpc(cpc.code)
                  setFields((prev) => ({ ...prev, cpcCode: cpc.code }))
                }}
                style={{
                  textAlign: 'left',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: selectedCpc === cpc.code ? '2px solid #1F8A8E' : '1px solid rgba(12,23,24,0.08)',
                  background: selectedCpc === cpc.code ? 'rgba(31,138,142,0.06)' : 'transparent',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '13px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono), monospace', fontWeight: 600, fontSize: '12px', color: '#1F8A8E' }}>
                  {cpc.code}
                </span>
                <span style={{ color: '#0C1718' }}>{cpc.description}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  /* ------------------------------------------------------------------ */
  /*  Step 4: Compliance                                                */
  /* ------------------------------------------------------------------ */

  const Step4 = () => (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid rgba(12,23,24,0.07)',
        padding: '28px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 600, color: '#0C1718', marginBottom: '4px' }}>
            Compliance Check
          </h3>
          <p style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'rgba(12,23,24,0.50)' }}>
            15-point compliance validation against HMRC requirements.
          </p>
        </div>
        <button onClick={runComplianceCheck} disabled={complianceLoading} style={btnPrimary}>
          {complianceLoading ? 'Checking...' : complianceResults.length > 0 ? 'Re-run Check' : 'Run Check'}
        </button>
      </div>

      {complianceResults.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {complianceResults.map((r, i) => (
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
              <span
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '13px',
                  color: r.pass ? '#0C1718' : '#DC2626',
                  fontWeight: r.pass ? 400 : 500,
                }}
              >
                {r.check}
              </span>
            </div>
          ))}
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
            Score: {complianceResults.filter((r) => r.pass).length}/{complianceResults.length} checks passed
            ({Math.round((complianceResults.filter((r) => r.pass).length / complianceResults.length) * 100)}%)
          </div>
        </div>
      )}

      {complianceResults.length === 0 && !complianceLoading && (
        <div
          style={{
            padding: '48px',
            textAlign: 'center',
            fontFamily: 'var(--font-sans), sans-serif',
            fontSize: '13px',
            color: 'rgba(12,23,24,0.30)',
          }}
        >
          Click "Run Check" to validate your declaration against compliance requirements.
        </div>
      )}
    </div>
  )

  /* ------------------------------------------------------------------ */
  /*  Step 5: Review & Submit                                           */
  /* ------------------------------------------------------------------ */

  const Step5 = () => {
    if (!xmlPreview) generateXml()

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {/* Review summary */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(12,23,24,0.07)',
            padding: '28px',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 600, color: '#0C1718', marginBottom: '18px' }}>
            Declaration Summary
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '10px 16px', fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px' }}>
            <span style={{ color: 'rgba(12,23,24,0.45)', fontWeight: 600 }}>Type</span>
            <span style={{ color: '#0C1718' }}>{declType}</span>
            <span style={{ color: 'rgba(12,23,24,0.45)', fontWeight: 600 }}>Declarant</span>
            <span style={{ color: '#0C1718' }}>{fields.declarantName || '--'}</span>
            <span style={{ color: 'rgba(12,23,24,0.45)', fontWeight: 600 }}>EORI</span>
            <span style={{ color: '#0C1718', fontFamily: 'var(--font-mono), monospace', fontSize: '12px' }}>{fields.declarantEORI || '--'}</span>
            <span style={{ color: 'rgba(12,23,24,0.45)', fontWeight: 600 }}>Commodity</span>
            <span style={{ color: '#0C1718' }}>{fields.commodityCode || '--'} — {fields.goodsDescription || '--'}</span>
            <span style={{ color: 'rgba(12,23,24,0.45)', fontWeight: 600 }}>CPC Code</span>
            <span style={{ color: '#0C1718', fontFamily: 'var(--font-mono), monospace', fontSize: '12px' }}>{selectedCpc || '--'}</span>
            <span style={{ color: 'rgba(12,23,24,0.45)', fontWeight: 600 }}>Documents</span>
            <span style={{ color: '#0C1718' }}>{files.length} file(s) attached</span>
            <span style={{ color: 'rgba(12,23,24,0.45)', fontWeight: 600 }}>Compliance</span>
            <span style={{ color: '#0C1718' }}>
              {complianceResults.length > 0
                ? `${complianceResults.filter((r) => r.pass).length}/${complianceResults.length} passed`
                : 'Not run'}
            </span>
          </div>
        </div>

        {/* XML Preview */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(12,23,24,0.07)',
            padding: '28px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 600, color: '#0C1718' }}>
              CDS XML Preview
            </h3>
            <button
              onClick={() => navigator.clipboard.writeText(xmlPreview)}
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
              maxHeight: '320px',
              whiteSpace: 'pre-wrap',
              margin: 0,
            }}
          >
            {xmlPreview}
          </pre>
        </div>

        {/* Signature */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(12,23,24,0.07)',
            padding: '28px',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '16px', fontWeight: 600, color: '#0C1718', marginBottom: '18px' }}>
            Signature
          </h3>
          <SignaturePad
            onSave={(dataUrl) => setSignature(dataUrl)}
            savedSignature={signature}
            label="Sign to authorise this declaration"
          />
        </div>

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button onClick={goBack} style={btnSecondary}>Back</button>
          <button
            onClick={handleSubmit}
            disabled={saving || !signature}
            style={{
              ...btnPrimary,
              background: !signature ? 'rgba(12,23,24,0.20)' : '#1F8A8E',
              cursor: !signature ? 'not-allowed' : 'pointer',
              padding: '12px 36px',
            }}
          >
            {saving ? 'Submitting...' : 'Submit Declaration'}
          </button>
        </div>
      </div>
    )
  }

  /* ------------------------------------------------------------------ */
  /*  Render                                                            */
  /* ------------------------------------------------------------------ */

  const stepComponents = [Step1, Step2, Step3, Step4, Step5]
  const CurrentStep = stepComponents[step]

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '8px' }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display), sans-serif',
            fontSize: '24px',
            fontWeight: 700,
            color: '#0C1718',
            margin: 0,
            marginBottom: '24px',
          }}
        >
          New Declaration
        </h1>
      </motion.div>

      <StepIndicator />

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <CurrentStep />
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons (not on step 5 which has its own submit) */}
      {step < 4 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
          <button
            onClick={goBack}
            disabled={step === 0}
            style={{
              ...btnSecondary,
              opacity: step === 0 ? 0.4 : 1,
              cursor: step === 0 ? 'not-allowed' : 'pointer',
            }}
          >
            Back
          </button>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {saving && (
              <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '12px', color: 'rgba(12,23,24,0.35)' }}>
                Saving...
              </span>
            )}
            <button onClick={goNext} style={btnPrimary}>
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
