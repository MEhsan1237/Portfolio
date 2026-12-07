import { NextRequest, NextResponse } from 'next/server'
import { siteConfig } from '@/config/site.config'
import { readResumePdfBuffer } from '@/services/resume.service'

export async function GET(request: NextRequest) {
  const buffer = await readResumePdfBuffer()

  if (!buffer) {
    return NextResponse.json(
      {
        ok: false,
        error: `CV PDF not found or invalid. Place your original PDF at ${siteConfig.cv.relativeDiskPath}.`,
      },
      { status: 404 },
    )
  }

  const isDownload = request.nextUrl.searchParams.get('download') === '1'
  const disposition = isDownload
    ? `attachment; filename="${siteConfig.cv.downloadName}"`
    : `inline; filename="${siteConfig.cv.downloadName}"`

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': disposition,
      'Content-Length': String(buffer.byteLength),
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=3600, must-revalidate',
    },
  })
}
