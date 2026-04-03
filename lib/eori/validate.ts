/**
 * EORI Validation
 * Validates Economic Operator Registration and Identification numbers
 * against HMRC format requirements. In production, this would call
 * the HMRC EORI API for real-time verification.
 */

export interface EoriValidationResult {
  valid: boolean
  eori: string
  country: string
  format: 'GB' | 'XI' | 'unknown'
  message: string
  checkedAt: string
}

// Mock EORI registry for demo purposes
const DEMO_EORIS: Record<string, { name: string; valid: boolean }> = {
  'GB123456789012': { name: 'Techport Demo Ltd', valid: true },
  'GB987654321098': { name: 'Demo Importer PLC', valid: true },
  'GB111222333444': { name: 'UK Trade Solutions', valid: true },
  'GB555666777888': { name: 'British Freight Co', valid: true },
  'XI123456789012': { name: 'NI Trading Ltd', valid: true },
}

export function validateEoriFormat(eori: string): { valid: boolean; format: 'GB' | 'XI' | 'unknown'; message: string } {
  const cleaned = eori.replace(/\s/g, '').toUpperCase()

  if (cleaned.startsWith('GB')) {
    const digits = cleaned.substring(2)
    if (/^\d{12}$/.test(digits) || /^\d{15}$/.test(digits)) {
      return { valid: true, format: 'GB', message: 'Valid GB EORI format' }
    }
    return { valid: false, format: 'GB', message: 'GB EORI must be GB followed by 12 or 15 digits' }
  }

  if (cleaned.startsWith('XI')) {
    const digits = cleaned.substring(2)
    if (/^\d{12}$/.test(digits)) {
      return { valid: true, format: 'XI', message: 'Valid XI (Northern Ireland) EORI format' }
    }
    return { valid: false, format: 'XI', message: 'XI EORI must be XI followed by 12 digits' }
  }

  return { valid: false, format: 'unknown', message: 'EORI must start with GB or XI' }
}

export async function validateEori(eori: string): Promise<EoriValidationResult> {
  const cleaned = eori.replace(/\s/g, '').toUpperCase()
  const formatCheck = validateEoriFormat(cleaned)

  if (!formatCheck.valid) {
    return {
      valid: false,
      eori: cleaned,
      country: cleaned.substring(0, 2),
      format: formatCheck.format,
      message: formatCheck.message,
      checkedAt: new Date().toISOString(),
    }
  }

  // Check mock registry (in production: call HMRC API)
  const registryEntry = DEMO_EORIS[cleaned]

  if (registryEntry) {
    return {
      valid: registryEntry.valid,
      eori: cleaned,
      country: cleaned.substring(0, 2),
      format: formatCheck.format,
      message: registryEntry.valid
        ? `Registered to: ${registryEntry.name}`
        : 'EORI found but marked as inactive',
      checkedAt: new Date().toISOString(),
    }
  }

  // Format is valid but not in demo registry — in production this would be a real API call
  return {
    valid: true,
    eori: cleaned,
    country: cleaned.substring(0, 2),
    format: formatCheck.format,
    message: 'EORI format valid (registry check simulated in demo mode)',
    checkedAt: new Date().toISOString(),
  }
}
