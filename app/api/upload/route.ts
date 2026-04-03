import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'


const DOC_TYPE_MAP: Record<string, string> = {
  'commercial invoice': 'commercial_invoice',
  'packing list': 'packing_list',
  'bill of lading': 'bill_of_lading',
  'air waybill': 'air_waybill',
  'eur.1': 'eur1',
  'eur1': 'eur1',
  'atr': 'eur1',
  'cmr': 'cmr',
  'customs entry': 'customs_entry',
  'combined': 'combined',
}

function detectDocType(fileName: string): string {
  const lower = fileName.toLowerCase()
  for (const [key, value] of Object.entries(DOC_TYPE_MAP)) {
    if (lower.includes(key.replace(/\s/g, '')) || lower.includes(key.replace(/\s/g, '_'))) {
      return value
    }
  }
  if (lower.endsWith('.xml') || lower.endsWith('.edi')) return 'customs_entry'
  return 'commercial_invoice' // Default
}

// POST /api/upload — upload a document for a declaration
export async function POST(req: NextRequest) {
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const formData = await req.formData()
  const file = formData.get('file') as File | null
  const declarationId = formData.get('declarationId') as string | null
  const docType = formData.get('docType') as string | null

  if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  if (!declarationId) return NextResponse.json({ error: 'Declaration ID is required' }, { status: 400 })

  // Verify declaration belongs to user
  const declaration = await prisma.declaration.findFirst({ where: { id: declarationId, userId } })
  if (!declaration) return NextResponse.json({ error: 'Declaration not found' }, { status: 404 })

  // Save file
  const uploadDir = join(process.cwd(), 'uploads', declarationId)
  await mkdir(uploadDir, { recursive: true })

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)
  const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`
  const filePath = join(uploadDir, fileName)
  await writeFile(filePath, buffer)

  const ext = file.name.split('.').pop()?.toLowerCase() || 'unknown'

  const document = await prisma.document.create({
    data: {
      declarationId,
      fileName: file.name,
      fileType: ext,
      fileSize: buffer.length,
      filePath: `uploads/${declarationId}/${fileName}`,
      docType: docType || detectDocType(file.name),
    },
  })

  await prisma.auditLog.create({
    data: {
      userId,
      declarationId,
      action: 'document_uploaded',
      details: JSON.stringify({ fileName: file.name, fileType: ext, size: buffer.length }),
    },
  })

  return NextResponse.json({ document }, { status: 201 })
}
