import type { Transition, Variants } from 'motion/react'

export const MOTION_DURATIONS = {
  fast: 0.18,
  base: 0.36,
  slow: 0.52,
} as const

export const MOTION_EASING = {
  outExpo: [0.22, 1, 0.36, 1] as const,
  inOut: [0.4, 0, 0.2, 1] as const,
}

export const MOTION_SPRINGS = {
  snappy: { type: 'spring', stiffness: 400, damping: 30 } satisfies Transition,
  gentle: { type: 'spring', stiffness: 260, damping: 26 } satisfies Transition,
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.base,
      ease: MOTION_EASING.outExpo,
    },
  },
}

export const fadeScaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.base,
      ease: MOTION_EASING.outExpo,
    },
  },
}

export function createStaggerContainer(staggerChildren = 0.06, delayChildren = 0.04): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  }
}

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.base,
      ease: MOTION_EASING.outExpo,
    },
  },
}

export const badgeItemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: MOTION_DURATIONS.fast,
      ease: MOTION_EASING.outExpo,
    },
  },
}

export const timelineLineVariants: Variants = {
  hidden: { scaleY: 0, opacity: 0.3 },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: MOTION_EASING.outExpo,
    },
  },
}
