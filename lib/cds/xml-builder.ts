/**
 * CDS XML Declaration Builder
 * Generates WCO Data Model 3.6 compliant XML for HMRC CDS submissions.
 */

interface DeclarationData {
  type: string
  referenceNumber?: string
  declarantEori?: string
  consigneeEori?: string
  consigneeName?: string
  consigneeAddress?: string
  commodityCode?: string
  goodsDescription?: string
  grossWeight?: number
  netWeight?: number
  itemCount?: number
  packageCount?: number
  packageType?: string
  countryOfOrigin?: string
  countryOfDest?: string
  exportCountry?: string
  transportMode?: string
  transportId?: string
  containerNumber?: string
  invoiceValue?: number
  currency?: string
  statisticalValue?: number
  dutyAmount?: number
  vatAmount?: number
  cpcCode?: string
  additionalCpc?: string
  preferenceCode?: string
  previousDocRef?: string
  documentCodes?: string
}

const DECLARATION_TYPE_MAP: Record<string, { functionCode: string; typeCode: string; description: string }> = {
  H1: { functionCode: '9', typeCode: 'IMZ', description: 'Import declaration' },
  H2: { functionCode: '9', typeCode: 'EXZ', description: 'Export declaration' },
  H3: { functionCode: '9', typeCode: 'IMZ', description: 'Temporary storage declaration' },
  H4: { functionCode: '9', typeCode: 'IMZ', description: 'Temporary admission' },
  ENS: { functionCode: '9', typeCode: 'ENS', description: 'Entry summary declaration' },
  EXS: { functionCode: '9', typeCode: 'EXS', description: 'Exit summary declaration' },
  T1: { functionCode: '9', typeCode: 'TRA', description: 'Common transit' },
  T2: { functionCode: '9', typeCode: 'TRA', description: 'Union transit' },
  CW: { functionCode: '9', typeCode: 'IMZ', description: 'Customs warehousing' },
  IP: { functionCode: '9', typeCode: 'IMZ', description: 'Inward processing' },
  TA: { functionCode: '9', typeCode: 'IMZ', description: 'Temporary admission' },
}

const TRANSPORT_MODE_CODES: Record<string, string> = {
  sea: '1',
  rail: '2',
  road: '3',
  air: '4',
  post: '5',
  multimodal: '6',
  pipeline: '7',
  inland_waterway: '8',
}

const PACKAGE_TYPE_CODES: Record<string, string> = {
  box: 'BX',
  carton: 'CT',
  pallet: 'PX',
  container: 'CN',
  bag: 'BG',
  drum: 'DR',
  crate: 'CR',
  barrel: 'BA',
  roll: 'RL',
  bale: 'BL',
  bundle: 'BE',
  tank: 'TK',
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function xmlTag(tag: string, value: string | number | undefined | null, attrs?: Record<string, string>): string {
  if (value === undefined || value === null || value === '') return ''
  const attrStr = attrs ? ' ' + Object.entries(attrs).map(([k, v]) => `${k}="${escapeXml(v)}"`).join(' ') : ''
  return `<${tag}${attrStr}>${escapeXml(String(value))}</${tag}>`
}

export function generateCdsXml(data: DeclarationData): string {
  const declType = DECLARATION_TYPE_MAP[data.type] || DECLARATION_TYPE_MAP.H1
  const now = new Date()
  const dateStr = now.toISOString().split('T')[0].replace(/-/g, '')
  const timeStr = now.toISOString().split('T')[1].substring(0, 8).replace(/:/g, '')
  const transportCode = data.transportMode ? TRANSPORT_MODE_CODES[data.transportMode] || '3' : '3'
  const packageCode = data.packageType ? PACKAGE_TYPE_CODES[data.packageType] || 'PK' : 'PK'

  let docCodes: string[] = []
  if (data.documentCodes) {
    try { docCodes = JSON.parse(data.documentCodes) } catch { /* ignore */ }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<md:MetaData xmlns="urn:wco:datamodel:WCO:DEC-DMS:2"
  xmlns:md="urn:wco:datamodel:WCO:DocumentMetaData-DMS:2"
  xmlns:clm63055="urn:un:unece:uncefact:codelist:standard:UNECE:AgencyIdentificationCode:D12B"
  xmlns:ds="urn:wco:datamodel:WCO:MetaData_DS-DMS:2">
  <md:WCODataModelVersionCode>3.6</md:WCODataModelVersionCode>
  <md:WCOTypeName>DEC</md:WCOTypeName>
  <md:ResponsibleCountryCode>GB</md:ResponsibleCountryCode>
  <md:ResponsibleAgencyName>HMRC</md:ResponsibleAgencyName>
  <md:AgencyAssignedCustomizationCode>v2.1</md:AgencyAssignedCustomizationCode>
  <md:AgencyAssignedCustomizationVersionCode>2.1</md:AgencyAssignedCustomizationVersionCode>
  <Declaration>
    ${xmlTag('FunctionCode', declType.functionCode)}
    ${xmlTag('FunctionalReferenceID', data.referenceNumber || `TP${dateStr}${Math.random().toString(36).substring(2, 8).toUpperCase()}`)}
    ${xmlTag('TypeCode', declType.typeCode)}
    ${xmlTag('GoodsItemQuantity', data.itemCount || 1)}
    ${xmlTag('TotalPackageQuantity', data.packageCount || 1)}
    <AcceptanceDateTime>
      <DateTimeString formatCode="304">${dateStr}${timeStr}+00</DateTimeString>
    </AcceptanceDateTime>
    ${data.declarantEori ? `<Declarant>
      <ID>${escapeXml(data.declarantEori)}</ID>
    </Declarant>` : ''}
    ${data.consigneeEori || data.consigneeName ? `<Consignee>
      ${xmlTag('ID', data.consigneeEori)}
      ${xmlTag('Name', data.consigneeName)}
      ${data.consigneeAddress ? `<Address>
        ${xmlTag('Line', data.consigneeAddress)}
        ${xmlTag('CountryCode', data.countryOfDest || 'GB')}
      </Address>` : ''}
    </Consignee>` : ''}
    ${data.exportCountry ? `<ExportCountry>
      ${xmlTag('ID', data.exportCountry)}
    </ExportCountry>` : ''}
    <GoodsShipment>
      ${xmlTag('TransactionNatureCode', '1')}
      ${data.countryOfDest ? `<Destination>
        ${xmlTag('CountryCode', data.countryOfDest)}
      </Destination>` : ''}
      <GovernmentAgencyGoodsItem>
        ${xmlTag('SequenceNumeric', '1')}
        ${xmlTag('StatisticalValueAmount', data.statisticalValue, { currencyID: data.currency || 'GBP' })}
        ${data.commodityCode ? `<Commodity>
          <Classification>
            ${xmlTag('ID', data.commodityCode)}
            <IdentificationTypeCode>TSP</IdentificationTypeCode>
          </Classification>
          ${xmlTag('Description', data.goodsDescription)}
          ${data.grossWeight ? `<GoodsMeasure>
            ${xmlTag('GrossMassMeasure', data.grossWeight, { unitCode: 'KGM' })}
            ${data.netWeight ? xmlTag('NetNetWeightMeasure', data.netWeight, { unitCode: 'KGM' }) : ''}
          </GoodsMeasure>` : ''}
        </Commodity>` : ''}
        ${data.countryOfOrigin ? `<Origin>
          ${xmlTag('CountryCode', data.countryOfOrigin)}
        </Origin>` : ''}
        ${data.cpcCode ? `<GovernmentProcedure>
          ${xmlTag('CurrentCode', data.cpcCode.substring(0, 2))}
          ${xmlTag('PreviousCode', data.cpcCode.substring(2, 4) || '00')}
        </GovernmentProcedure>` : ''}
        ${data.additionalCpc ? `<GovernmentProcedure>
          ${xmlTag('CurrentCode', data.additionalCpc)}
        </GovernmentProcedure>` : ''}
        <Packaging>
          ${xmlTag('SequenceNumeric', '1')}
          ${xmlTag('MarksNumbersID', 'N/M')}
          ${xmlTag('QuantityQuantity', data.packageCount || 1)}
          ${xmlTag('TypeCode', packageCode)}
        </Packaging>
        ${docCodes.map((code, idx) => `<PreviousDocument>
          ${xmlTag('CategoryCode', 'Y')}
          ${xmlTag('ID', data.previousDocRef || 'N/A')}
          ${xmlTag('TypeCode', code)}
          ${xmlTag('LineNumeric', idx + 1)}
        </PreviousDocument>`).join('\n        ')}
      </GovernmentAgencyGoodsItem>
      ${data.invoiceValue ? `<TradeTerms>
        <ConditionCode>CIF</ConditionCode>
        ${xmlTag('LocationName', data.countryOfDest || 'GB')}
      </TradeTerms>` : ''}
      <Consignment>
        ${data.containerNumber ? `<ContainerCode>1</ContainerCode>` : `<ContainerCode>0</ContainerCode>`}
        <ArrivalTransportMeans>
          ${xmlTag('ModeCode', transportCode)}
          ${xmlTag('ID', data.transportId)}
        </ArrivalTransportMeans>
        ${data.containerNumber ? `<TransportEquipment>
          ${xmlTag('SequenceNumeric', '1')}
          ${xmlTag('ID', data.containerNumber)}
        </TransportEquipment>` : ''}
      </Consignment>
      ${data.invoiceValue ? `<CustomsValuation>
        <MethodCode>1</MethodCode>
        ${xmlTag('ChargeDeduction', data.invoiceValue)}
      </CustomsValuation>` : ''}
    </GoodsShipment>
    ${data.dutyAmount !== undefined || data.vatAmount !== undefined ? `<DutyTaxFee>
      ${data.dutyAmount !== undefined ? `<Payment>
        <TaxAssessedAmount currencyID="${data.currency || 'GBP'}">${data.dutyAmount}</TaxAssessedAmount>
        <PaymentAmount currencyID="${data.currency || 'GBP'}">${data.dutyAmount}</PaymentAmount>
      </Payment>` : ''}
    </DutyTaxFee>` : ''}
  </Declaration>
</md:MetaData>`

  return xml
}

export function validateCdsXml(xml: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!xml.includes('WCODataModelVersionCode>3.6<')) {
    errors.push('Missing or incorrect WCO Data Model version (expected 3.6)')
  }
  if (!xml.includes('<Declaration>')) {
    errors.push('Missing Declaration root element')
  }
  if (!xml.includes('<FunctionCode>')) {
    errors.push('Missing FunctionCode')
  }
  if (!xml.includes('<TypeCode>')) {
    errors.push('Missing TypeCode')
  }
  if (!xml.includes('<Declarant>')) {
    errors.push('Missing Declarant element — EORI required')
  }
  if (!xml.includes('<GoodsShipment>')) {
    errors.push('Missing GoodsShipment element')
  }
  if (!xml.includes('<GovernmentAgencyGoodsItem>')) {
    errors.push('Missing GovernmentAgencyGoodsItem')
  }
  if (!xml.includes('<Commodity>')) {
    errors.push('Missing Commodity classification')
  }
  if (!xml.includes('<GovernmentProcedure>')) {
    errors.push('Missing GovernmentProcedure (CPC code)')
  }

  return { valid: errors.length === 0, errors }
}
