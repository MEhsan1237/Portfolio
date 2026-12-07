'use client'

import { motion } from 'motion/react'
import * as React from 'react'
import {
  badgeItemVariants,
  createStaggerContainer,
  fadeUpVariants,
  MOTION_DURATIONS,
  MOTION_EASING,
  staggerItemVariants,
  timelineLineVariants,
  VIEWPORT_ONCE,
} from '@/lib/motion'

interface MotionRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function MotionReveal({ children, className, delay = 0 }: MotionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_DURATIONS.base,
        delay,
        ease: MOTION_EASING.outExpo,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MotionPageEntrance({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUpVariants}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MotionStaggerGroup({
  children,
  className,
  stagger = 0.06,
  immediate = false,
}: {
  children: React.ReactNode
  className?: string
  stagger?: number
  immediate?: boolean
}) {
  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={createStaggerContainer(stagger, 0.03)}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={createStaggerContainer(stagger, 0.03)}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MotionStaggerItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  )
}

export function MotionBadgeItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.span variants={badgeItemVariants} className={className}>
      {children}
    </motion.span>
  )
}

export function MotionHoverCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASING.outExpo }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MotionTimelineLine({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={timelineLineVariants}
      style={{ originY: 0 }}
      className={className}
    />
  )
}
