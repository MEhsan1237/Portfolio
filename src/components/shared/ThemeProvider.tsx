'use client'

import { MotionConfig } from 'motion/react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import * as React from 'react'
import { themeConfig } from '@/config/theme.config'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={themeConfig.defaultTheme}
      storageKey={themeConfig.storageKey}
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </NextThemesProvider>
  )
}
