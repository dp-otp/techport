import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { createDeclarationSchema } from '@/lib/validators/declaration'


// GET /api/declarations — list user's declarations
export async function GET(req: NextRequest) {
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const url = new URL(req.url)
  const status = url.searchParams.get('status')
  const type = url.searchParams.get('type')
  const page = parseInt(url.searchParams.get('page') || '1')
  const limit = parseInt(url.searchParams.get('limit') || '20')

  const where: Record<string, unknown> = { userId }
  if (status) where.status = status
  if (type) where.type = type

  const [declarations, total] = await Promise.all([
    prisma.declaration.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: { documents: true },
    }),
    prisma.declaration.count({ where }),
  ])

  return NextResponse.json({
    declarations,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  })
}

// POST /api/declarations — create new declaration
export async function POST(req: NextRequest) {
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parsed = createDeclarationSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten() }, { status: 400 })
  }

  const declaration = await prisma.declaration.create({
    data: {
      userId,
      ...parsed.data,
      referenceNumber: `TP-${Date.now().toString(36).toUpperCase()}`,
    },
  })

  // Audit log
  await prisma.auditLog.create({
    data: {
      userId,
      declarationId: declaration.id,
      action: 'created',
      details: JSON.stringify({ type: declaration.type }),
    },
  })

  return NextResponse.json({ declaration }, { status: 201 })
}
