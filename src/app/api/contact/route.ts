import { NextRequest, NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/rate-limit'
import { sendContactEmail } from '@/services/email.service'
import { contactSchema } from '@/validations/contact.schema'

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown'
  }
  return request.headers.get('x-real-ip') || 'unknown'
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request)
    const limit = checkRateLimit(`contact:${clientIp}`, 5, 15 * 60 * 1000)

    if (!limit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSeconds) },
        },
      )
    }

    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Invalid JSON request body.' },
        { status: 400 },
      )
    }

    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Please check the form fields and fix validation errors.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      )
    }

    const payload = parsed.data

    // Honeypot & ultra-fast bot submission guard
    if (payload.website && payload.website.length > 0) {
      return NextResponse.json({
        ok: true,
        data: { accepted: true },
        message: 'Thank you! Your message has been received.',
      })
    }

    if (typeof payload.startedAt === 'number' && Date.now() - payload.startedAt < 1200) {
      return NextResponse.json(
        { ok: false, error: 'Submission was too fast. Please try again.' },
        { status: 400 },
      )
    }

    const delivery = await sendContactEmail(payload)

    return NextResponse.json({
      ok: true,
      data: delivery,
      message: 'Thank you! Your inquiry has been delivered to Muhammad Ehsan.',
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unexpected server error while sending message.'
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}
