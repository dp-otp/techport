import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'


// POST /api/signatures — save user's default signature
export async function POST(req: NextRequest) {
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { signatureData } = await req.json()

  if (!signatureData || typeof signatureData !== 'string') {
    return NextResponse.json({ error: 'Signature data (base64 PNG) is required' }, { status: 400 })
  }

  // Validate it looks like a data URL or base64
  if (!signatureData.startsWith('data:image/') && !signatureData.startsWith('iVBOR')) {
    return NextResponse.json({ error: 'Invalid signature format — expected base64 PNG' }, { status: 400 })
  }

  await prisma.user.update({
    where: { id: userId },
    data: { signatureData },
  })

  return NextResponse.json({ success: true, message: 'Signature saved' })
}

// GET /api/signatures — get user's saved signature
export async function GET(req: NextRequest) {
  const userId = req.headers.get('x-user-id')
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { signatureData: true },
  })

  if (!user?.signatureData) {
    return NextResponse.json({ signatureData: null })
  }

  return NextResponse.json({ signatureData: user.signatureData })
}
