import { NextRequest, NextResponse } from 'next/server'
import { validateEori } from '@/lib/eori/validate'
import { z } from 'zod'

const schema = z.object({ eori: z.string().min(1) })

export async function POST(req: NextRequest) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'EORI number is required' }, { status: 400 })
  }

  const result = await validateEori(parsed.data.eori)
  return NextResponse.json(result)
}
