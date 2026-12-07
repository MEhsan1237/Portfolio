'use client'

import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { MOTION_EASING, MOTION_SPRINGS } from '@/lib/motion'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          transition={MOTION_SPRINGS.snappy}
          className="group fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--bg-surface)]/95 text-[var(--accent-primary)] shadow-[var(--shadow-card)] backdrop-blur-md transition-colors duration-200 hover:bg-[var(--accent-primary)] hover:text-white cursor-pointer"
        >
          <ArrowUp
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
            style={{ transitionTimingFunction: `cubic-bezier(${MOTION_EASING.outExpo.join(',')})` }}
          />
        </motion.button>
      ) : null}
    </AnimatePresence>
  )
}
