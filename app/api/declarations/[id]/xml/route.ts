import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { generateCdsXml, validateCdsXml } from '@/lib/cds/xml-builder'


// POST /api/declarations/[id]/xml — generate CDS XML
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const declaration = await prisma.declaration.findFirst({ where: { id, userId } })
  if (!declaration) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const xml = generateCdsXml(declaration)
  const validation = validateCdsXml(xml)

  // Save XML to declaration
  await prisma.declaration.update({
    where: { id },
    data: { cdsXml: xml },
  })

  await prisma.auditLog.create({
    data: { userId, declarationId: id, action: 'xml_generated', details: JSON.stringify({ valid: validation.valid, errors: validation.errors }) },
  })

  return NextResponse.json({
    xml,
    validation,
  })
}

// GET /api/declarations/[id]/xml — retrieve generated XML
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const declaration = await prisma.declaration.findFirst({ where: { id, userId } })
  if (!declaration) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  if (!declaration.cdsXml) {
    return NextResponse.json({ error: 'XML not yet generated. POST to generate.' }, { status: 404 })
  }

  return new NextResponse(declaration.cdsXml, {
    headers: { 'Content-Type': 'application/xml', 'Content-Disposition': `attachment; filename="declaration-${id}.xml"` },
  })
}
