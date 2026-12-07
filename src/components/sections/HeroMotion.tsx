'use client'

import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { MOTION_EASING } from '@/lib/motion'

export function HeroAmbientGlow() {
  return (
    <motion.div
      aria-hidden="true"
      animate={{
        opacity: [0.45, 0.72, 0.45],
        scale: [0.98, 1.03, 0.98],
      }}
      transition={{
        duration: 8,
        repeat: Number.POSITIVE_INFINITY,
        ease: 'easeInOut',
      }}
      className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(92vw,720px)] -translate-x-1/2 rounded-full bg-[var(--accent-primary)]/15 blur-3xl hidden sm:block"
    />
  )
}

export function HeroCardFloat({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.16, ease: MOTION_EASING.outExpo }}
      whileHover={{ y: -3 }}
    >
      {children}
    </motion.div>
  )
}

export function HeroScrollCue() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="mt-10 hidden sm:flex justify-center"
    >
      <Link
        href="/#about"
        aria-label="Scroll to explore About section"
        className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] transition-colors"
      >
        <span>Scroll to explore</span>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.span>
      </Link>
    </motion.div>
  )
}
