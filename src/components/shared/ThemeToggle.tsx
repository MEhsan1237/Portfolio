'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { motion } from 'motion/react'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { cn } from '@/lib/cn'
import { MOTION_SPRINGS } from '@/lib/motion'

const THEME_OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const

const emptySubscribe = () => () => {}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'inline-flex h-9 w-[104px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1',
          className,
        )}
      />
    )
  }

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className={cn(
        'inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1',
        className,
      )}
    >
      {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
        const active = theme === value
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={`Switch to ${label} theme`}
            aria-pressed={active}
            title={`${label} theme`}
            className={cn(
              'relative inline-flex h-7 w-8 items-center justify-center rounded-lg text-xs transition-colors cursor-pointer',
              active
                ? 'text-[var(--accent-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
            )}
          >
            {active ? (
              <motion.span
                layoutId="active-theme-pill"
                transition={MOTION_SPRINGS.snappy}
                className="absolute inset-0 rounded-lg bg-[var(--bg-surface)] shadow-xs"
              />
            ) : null}
            <Icon className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 hover:scale-110" />
          </button>
        )
      })}
    </div>
  )
}
