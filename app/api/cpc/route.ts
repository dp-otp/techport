import { NextRequest, NextResponse } from 'next/server'

interface CpcCode {
  code: string
  series: string
  description: string
  conditions?: string
}

const CPC_DATABASE: CpcCode[] = [
  // 10 Series — Permanent Export
  { code: '1000', series: '10', description: 'Permanent export of goods', conditions: 'Standard export' },
  { code: '1007', series: '10', description: 'Export of goods after inward processing', conditions: 'IP authorisation required' },
  { code: '1040', series: '10', description: 'Export of goods previously imported under free circulation', conditions: 'Re-export' },
  { code: '1042', series: '10', description: 'Export of goods previously imported under VAT-exempt conditions' },

  // 11 Series — Inward Processing
  { code: '1100', series: '11', description: 'Inward processing — suspension system', conditions: 'IP authorisation required' },
  { code: '1114', series: '11', description: 'Inward processing — drawback system', conditions: 'IP authorisation required' },
  { code: '1121', series: '11', description: 'Inward processing — temporary admission goods', conditions: 'Combined IP/TA' },

  // 40 Series — Free Circulation
  { code: '4000', series: '40', description: 'Release to free circulation with simultaneous home use', conditions: 'Standard import' },
  { code: '4051', series: '40', description: 'Free circulation from customs warehouse', conditions: 'CW authorisation' },
  { code: '4053', series: '40', description: 'Free circulation from temporary storage', conditions: 'Temporary storage' },
  { code: '4054', series: '40', description: 'Free circulation from inward processing', conditions: 'IP discharge' },
  { code: '4071', series: '40', description: 'Free circulation from warehousing', conditions: 'Warehouse discharge' },

  // 42 Series — VAT Exempt
  { code: '4200', series: '42', description: 'Release to free circulation, VAT exempt — onward supply to another member state', conditions: 'EU/NI only' },
  { code: '4221', series: '42', description: 'Free circulation, VAT exempt from temporary admission' },
  { code: '4251', series: '42', description: 'Free circulation, VAT exempt from customs warehouse' },

  // 51 Series — Inward Processing (import)
  { code: '5100', series: '51', description: 'Entry to inward processing', conditions: 'IP authorisation required' },
  { code: '5111', series: '51', description: 'Inward processing after previous inward processing', conditions: 'Sequential IP' },
  { code: '5121', series: '51', description: 'Inward processing from temporary admission' },
  { code: '5151', series: '51', description: 'Inward processing from customs warehouse' },
  { code: '5153', series: '51', description: 'Inward processing from temporary storage' },

  // 53 Series — Temporary Storage / Import
  { code: '5300', series: '53', description: 'Entry to temporary storage facility', conditions: 'TSF authorisation' },

  // 61 Series — Re-import
  { code: '6100', series: '61', description: 'Re-import of goods with simultaneous release to free circulation' },
  { code: '6110', series: '61', description: 'Re-import of goods after outward processing', conditions: 'OP authorisation' },
  { code: '6121', series: '61', description: 'Re-import from temporary admission' },
  { code: '6131', series: '61', description: 'Re-import of goods previously exported' },

  // 71 Series — Customs Warehousing
  { code: '7100', series: '71', description: 'Entry to customs warehouse', conditions: 'CW authorisation required' },
  { code: '7110', series: '71', description: 'Entry to customs warehouse from another customs warehouse' },
  { code: '7121', series: '71', description: 'Entry to customs warehouse from temporary admission' },
  { code: '7151', series: '71', description: 'Entry to customs warehouse from inward processing' },
  { code: '7153', series: '71', description: 'Entry to customs warehouse from temporary storage' },
]

// GET /api/cpc?series=40&q=free
export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const series = url.searchParams.get('series')
  const query = url.searchParams.get('q')?.toLowerCase()

  let results = CPC_DATABASE

  if (series) {
    results = results.filter(c => c.series === series)
  }

  if (query) {
    results = results.filter(c =>
      c.code.includes(query) ||
      c.description.toLowerCase().includes(query) ||
      c.series.includes(query)
    )
  }

  return NextResponse.json({ codes: results, total: results.length })
}
