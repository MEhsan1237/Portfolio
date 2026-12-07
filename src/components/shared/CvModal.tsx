'use client'

import { AlertCircle, Download, ExternalLink, FileText } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/Modal'
import { siteConfig } from '@/config/site.config'

export function CvModal({
  available,
  triggerLabel = 'View CV',
  compact = false,
}: {
  available: boolean
  triggerLabel?: string
  compact?: boolean
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size={compact ? 'sm' : 'lg'}>
          <FileText className="h-4 w-4" />
          <span>{triggerLabel}</span>
        </Button>
      </DialogTrigger>
      <DialogContent
        title={`${siteConfig.name} — Curriculum Vitae`}
        description={siteConfig.role}
      >
        {!available ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-[var(--text-secondary)]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <div className="min-w-0 space-y-1">
                <p className="font-semibold text-[var(--text-primary)]">
                  CV PDF Not Yet Placed in Repository
                </p>
                <p className="text-xs sm:text-sm leading-relaxed">
                  Place your original CV PDF at{' '}
                  <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-xs text-[var(--accent-primary)]">
                    {siteConfig.cv.relativeDiskPath}
                  </code>{' '}
                  to activate live PDF preview and download.
                </p>
              </div>
            </div>
            <Button asChild variant="secondary" size="sm">
              <Link href={siteConfig.cv.previewRoute}>Open Resume Status Page</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {siteConfig.cv.downloadName}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Original verified PDF ready to preview or download.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <a href={siteConfig.cv.downloadUrl} download={siteConfig.cv.downloadName}>
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </a>
                </Button>
                <Button asChild variant="secondary" size="sm">
                  <Link href={siteConfig.cv.previewRoute}>
                    <ExternalLink className="h-4 w-4" />
                    <span>Full Page Viewer</span>
                  </Link>
                </Button>
              </div>
            </div>

            <div className="hidden sm:block overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              <iframe
                src={`${siteConfig.cv.apiUrl}#view=FitH`}
                title="Muhammad Ehsan Curriculum Vitae Preview"
                className="h-[460px] w-full border-0"
              />
            </div>

            <div className="sm:hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs text-[var(--text-secondary)] leading-relaxed">
              Mobile browsers open PDFs best via native download or a dedicated tab. Use{' '}
              <strong className="text-[var(--text-primary)]">Download PDF</strong> or{' '}
              <strong className="text-[var(--text-primary)]">Full Page Viewer</strong> above.
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
