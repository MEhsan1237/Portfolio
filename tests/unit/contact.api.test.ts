import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it } from 'vitest'
import { POST } from '@/app/api/contact/route'
import { resetRateLimitsForTest } from '@/lib/rate-limit'

function makeRequest(body: string, ip = '10.0.0.1'): NextRequest {
  return new NextRequest('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body,
  })
}

describe('POST /api/contact', () => {
  afterEach(() => {
    resetRateLimitsForTest()
  })

  it('returns 400 on malformed JSON', async () => {
    const res = await POST(makeRequest('{invalid-json'))
    expect(res.status).toBe(400)
    const data = await res.json()
    expect(data.ok).toBe(false)
  })

  it('returns 400 on invalid payload fields', async () => {
    const res = await POST(
      makeRequest(JSON.stringify({ name: 'A', email: 'bad', subject: 'x', message: 'short' })),
    )
    expect(res.status).toBe(400)
    const data = await res.json()
    expect(data.ok).toBe(false)
    expect(data.fieldErrors).toBeDefined()
  })

  it('enforces rate limiting after 5 requests from the same IP', async () => {
    const validPayload = JSON.stringify({
      name: 'Muhammad Ali',
      email: 'ali@example.com',
      subject: 'Flutter Engineering Role',
      message: 'We would love to discuss an engineering opportunity with your team.',
      website: '',
      startedAt: Date.now() - 5000,
    })

    for (let i = 0; i < 5; i += 1) {
      const res = await POST(makeRequest(validPayload, '10.0.0.99'))
      expect(res.status).toBe(200)
    }

    const blocked = await POST(makeRequest(validPayload, '10.0.0.99'))
    expect(blocked.status).toBe(429)
  })
})
