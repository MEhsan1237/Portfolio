import { describe, expect, it } from 'vitest'
import { contactSchema } from '@/validations/contact.schema'

describe('contactSchema', () => {
  it('accepts valid inquiry payloads', () => {
    const result = contactSchema.safeParse({
      name: 'Sarah Khan',
      email: 'sarah@example.com',
      subject: 'Flutter Mobile App Architecture',
      message: 'We need a senior Flutter developer to build our real-time delivery app.',
      website: '',
    })
    expect(result.success).toBe(true)
  })

  it('rejects invalid email and short message', () => {
    const result = contactSchema.safeParse({
      name: 'S',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'Too short',
      website: '',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      const fields = result.error.flatten().fieldErrors
      expect(fields.name).toBeDefined()
      expect(fields.email).toBeDefined()
      expect(fields.subject).toBeDefined()
      expect(fields.message).toBeDefined()
    }
  })

  it('rejects populated honeypot field', () => {
    const result = contactSchema.safeParse({
      name: 'Bot User',
      email: 'bot@example.com',
      subject: 'Spam offer',
      message: 'Click this link right now for free crypto prizes.',
      website: 'https://spam.example.com',
    })
    expect(result.success).toBe(false)
  })
})
