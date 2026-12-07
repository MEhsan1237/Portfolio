'use client'

import { AlertCircle, ArrowLeft, Download, ExternalLink, FileText, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { siteConfig } from '@/config/site.config'

export function ResumeViewer({
  available,
  sizeBytes,
}: {
  available: boolean
  sizeBytes: number
}) {
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [iframeError, setIframeError] = useState(false)

  const formattedSize =
    sizeBytes > 0 ? `${Math.max(1, Math.round(sizeBytes / 1024))} KB` : undefined

  if (!available) {
    return (
      <Card>
        <CardContent className="p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div className="min-w-0 space-y-1.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                CV PDF Not Yet Added
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Per strict portfolio integrity rules, no synthetic PDF is generated. Place your
                original CV PDF at{' '}
                <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-xs text-[var(--accent-primary)]">
                  {siteConfig.cv.relativeDiskPath}
                </code>{' '}
                to enable live inline preview and instant downloads.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Button asChild variant="secondary">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Portfolio</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
            <FileText className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] truncate">
              {siteConfig.cv.downloadName}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Verified PDF Document{formattedSize ? ` · ${formattedSize}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild size="md">
            <a href={siteConfig.cv.downloadUrl} download={siteConfig.cv.downloadName}>
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </Button>

          <Button asChild variant="secondary" size="md">
            <a href={siteConfig.cv.apiUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
              <span>Open in New Tab</span>
            </a>
          </Button>

          <Button asChild variant="ghost" size="md">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </Link>
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="relative min-h-[65dvh] w-full bg-[var(--bg-elevated)]">
          {!iframeLoaded && !iframeError ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
              <Loader2 className="h-6 w-6 animate-spin text-[var(--accent-primary)]" />
              <p className="text-sm text-[var(--text-secondary)]">Loading PDF document...</p>
            </div>
          ) : null}

          {iframeError ? (
            <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
              <AlertCircle className="h-6 w-6 text-amber-500" />
              <p className="text-sm text-[var(--text-secondary)] max-w-md">
                Inline PDF preview could not be rendered by this browser. Use Download CV or Open in
                New Tab above to view the full document.
              </p>
            </div>
          ) : (
            <iframe
              src={`${siteConfig.cv.apiUrl}#view=FitH`}
              title="Muhammad Ehsan CV PDF Viewer"
              onLoad={() => setIframeLoaded(true)}
              onError={() => setIframeError(true)}
              className="h-[75dvh] min-h-[480px] w-full border-0"
            />
          )}
        </div>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-xs text-[var(--text-secondary)]">
          Some mobile browsers (Android Chrome / iOS Safari) display only page 1 or prompt to open
          externally inside embedded frames. Use{' '}
          <a
            href={siteConfig.cv.downloadUrl}
            download={siteConfig.cv.downloadName}
            className="font-semibold text-[var(--accent-primary)] underline"
          >
            Download CV
          </a>{' '}
          or{' '}
          <a
            href={siteConfig.cv.apiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--accent-primary)] underline"
          >
            Open in New Tab
          </a>{' '}
          for full multi-page viewing on any device.
        </div>
      </Card>
    </div>
  )
}
