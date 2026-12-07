'use client'

import { Maximize2 } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/Modal'
import { MOTION_DURATIONS, MOTION_EASING } from '@/lib/motion'
import type { ProjectScreenshot } from '@/types/project.types'

export function ScreenshotGallery({ screenshots }: { screenshots: ProjectScreenshot[] }) {
  const [selected, setSelected] = useState<ProjectScreenshot | null>(null)

  if (screenshots.length === 0) return null

  return (
    <>
      <div className="grid grid-cols-1 gap-6">
        {screenshots.map((shot) => (
          <motion.figure
            key={shot.src}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATIONS.base, ease: MOTION_EASING.outExpo }}
            className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]"
          >
            <div className="relative aspect-[16/9] w-full bg-[var(--bg-elevated)]">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <button
                type="button"
                onClick={() => setSelected(shot)}
                aria-label={`Open full-screen preview of ${shot.caption}`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-opacity hover:bg-black/85 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Full-Screen Preview</span>
              </button>
            </div>
            <figcaption className="border-t border-[var(--border-subtle)] px-5 py-3 text-xs sm:text-sm text-[var(--text-secondary)]">
              {shot.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent
          title={selected?.caption ?? 'Screenshot Preview'}
          description={selected?.alt}
          className="max-w-5xl"
        >
          {selected ? (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="(max-width: 1280px) 95vw, 1024px"
                className="object-contain"
              />
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
