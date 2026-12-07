import { describe, expect, it } from 'vitest'
import { getResumeFileStatus } from '@/services/resume.service'

describe('resume.service', () => {
  it('accurately reports missing CV PDF without fabricating a replacement', async () => {
    const status = await getResumeFileStatus()
    expect(status.downloadName).toBe('Muhammad-Ehsan-CV.pdf')
    expect(status.available).toBe(status.isValidPdf)
  })
})
