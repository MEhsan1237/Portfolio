import { afterEach, describe, expect, it } from 'vitest'
import { checkRateLimit, resetRateLimitsForTest } from '@/lib/rate-limit'

describe('checkRateLimit', () => {
  afterEach(() => {
    resetRateLimitsForTest()
  })

  it('allows requests within the limit and blocks excess requests', () => {
    for (let i = 0; i < 3; i += 1) {
      const res = checkRateLimit('ip:1.2.3.4', 3, 60_000)
      expect(res.allowed).toBe(true)
    }
    const blocked = checkRateLimit('ip:1.2.3.4', 3, 60_000)
    expect(blocked.allowed).toBe(false)
    expect(blocked.remaining).toBe(0)
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0)
  })
})
