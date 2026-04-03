import { NextRequest, NextResponse } from 'next/server'
import { findBestResponse } from '@/lib/chat/matcher'

// POST /api/chat — get AI assistant response
export async function POST(req: NextRequest) {
  const body = await req.json()
  const { message } = body

  if (!message || typeof message !== 'string') {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 })
  }

  const match = findBestResponse(message)

  return NextResponse.json({
    response: match.response,
    category: match.category,
  })
}
