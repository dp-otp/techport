import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { runComplianceChecks, getComplianceScore, isSubmissionReady } from '@/lib/compliance/checker'


// POST /api/declarations/[id]/validate — run 15-point compliance check
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const declaration = await prisma.declaration.findFirst({ where: { id, userId } })
  if (!declaration) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const checks = runComplianceChecks(declaration)
  const score = getComplianceScore(checks)
  const ready = isSubmissionReady(checks)

  // Update declaration with compliance data
  const newStatus = ready ? 'validated' : declaration.status === 'draft' ? 'draft' : declaration.status
  await prisma.declaration.update({
    where: { id },
    data: {
      complianceScore: score,
      complianceData: JSON.stringify(checks),
      status: newStatus,
    },
  })

  await prisma.auditLog.create({
    data: {
      userId,
      declarationId: id,
      action: 'validated',
      details: JSON.stringify({ score, total: 15, ready }),
    },
  })

  return NextResponse.json({
    score,
    total: 15,
    submissionReady: ready,
    checks,
  })
}
