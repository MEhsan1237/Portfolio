import fs from 'node:fs/promises'
import path from 'node:path'
import { siteConfig } from '@/config/site.config'

export interface ResumeFileStatus {
  available: boolean
  isValidPdf: boolean
  sizeBytes: number
  filePath: string
  publicUrl: string
  apiUrl: string
  downloadUrl: string
  downloadName: string
}

const PDF_MAGIC_HEADER = '%PDF-'

export function getResumeDiskPath(): string {
  return path.join(process.cwd(), siteConfig.cv.relativeDiskPath)
}

/**
 * Inspects the configured CV PDF on disk and verifies its PDF magic header (%PDF-).
 * Never synthesizes or falls back to a fake PDF.
 */
export async function getResumeFileStatus(): Promise<ResumeFileStatus> {
  const filePath = getResumeDiskPath()

  try {
    const stat = await fs.stat(filePath)
    if (!stat.isFile() || stat.size < 5) {
      return {
        available: false,
        isValidPdf: false,
        sizeBytes: 0,
        filePath,
        publicUrl: siteConfig.cv.publicUrl,
        apiUrl: siteConfig.cv.apiUrl,
        downloadUrl: siteConfig.cv.downloadUrl,
        downloadName: siteConfig.cv.downloadName,
      }
    }

    const handle = await fs.open(filePath, 'r')
    try {
      const headerBuffer = Buffer.alloc(5)
      await handle.read(headerBuffer, 0, 5, 0)
      const isValidPdf = headerBuffer.toString('ascii') === PDF_MAGIC_HEADER
      return {
        available: isValidPdf,
        isValidPdf,
        sizeBytes: stat.size,
        filePath,
        publicUrl: siteConfig.cv.publicUrl,
        apiUrl: siteConfig.cv.apiUrl,
        downloadUrl: siteConfig.cv.downloadUrl,
        downloadName: siteConfig.cv.downloadName,
      }
    } finally {
      await handle.close()
    }
  } catch {
    return {
      available: false,
      isValidPdf: false,
      sizeBytes: 0,
      filePath,
      publicUrl: siteConfig.cv.publicUrl,
      apiUrl: siteConfig.cv.apiUrl,
      downloadUrl: siteConfig.cv.downloadUrl,
      downloadName: siteConfig.cv.downloadName,
    }
  }
}

export async function readResumePdfBuffer(): Promise<Buffer | null> {
  const status = await getResumeFileStatus()
  if (!status.available || !status.isValidPdf) {
    return null
  }
  return fs.readFile(status.filePath)
}
