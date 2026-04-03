import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { updateDeclarationSchema, signDeclarationSchema } from '@/lib/validators/declaration'


// GET /api/declarations/[id]
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const declaration = await prisma.declaration.findFirst({
    where: { id, userId },
    include: { documents: true, auditLogs: { orderBy: { createdAt: 'desc' }, take: 20 } },
  })

  if (!declaration) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  return NextResponse.json({ declaration })
}

// PUT /api/declarations/[id]
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const existing = await prisma.declaration.findFirst({ where: { id, userId } })
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (existing.status === 'submitted' || existing.status === 'accepted') {
    return NextResponse.json({ error: 'Cannot modify a submitted declaration' }, { status: 400 })
  }

  const body = await req.json()

  // Check if this is a signature update
  const sigParse = signDeclarationSchema.safeParse(body)
  if (sigParse.success) {
    const declaration = await prisma.declaration.update({
      where: { id },
      data: { signatureData: sigParse.data.signatureData, signedAt: new Date() },
    })
    await prisma.auditLog.create({
      data: { userId, declarationId: id, action: 'signed', details: 'Declaration signed' },
    })
    return NextResponse.json({ declaration })
  }

  const parsed = updateDeclarationSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten() }, { status: 400 })
  }

  const declaration = await prisma.declaration.update({
    where: { id },
    data: parsed.data,
  })

  await prisma.auditLog.create({
    data: {
      userId,
      declarationId: id,
      action: 'updated',
      details: JSON.stringify(Object.keys(parsed.data)),
    },
  })

  return NextResponse.json({ declaration })
}

// DELETE /api/declarations/[id]
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const existing = await prisma.declaration.findFirst({ where: { id, userId } })
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (existing.status === 'submitted' || existing.status === 'accepted') {
    return NextResponse.json({ error: 'Cannot delete a submitted declaration' }, { status: 400 })
  }

  await prisma.declaration.delete({ where: { id } })

  await prisma.auditLog.create({
    data: { userId, declarationId: id, action: 'deleted' },
  })

  return NextResponse.json({ success: true })
}
