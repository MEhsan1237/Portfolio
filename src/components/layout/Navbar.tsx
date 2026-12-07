'use client'

import { FileText, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Container } from '@/components/layout/Container'
import { CommandPalette } from '@/components/shared/CommandPalette'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { Button } from '@/components/ui/Button'
import { primaryNavItems, type SectionId } from '@/config/navigation.config'
import { siteConfig } from '@/config/site.config'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { cn } from '@/lib/cn'
import { MOTION_DURATIONS, MOTION_EASING, MOTION_SPRINGS } from '@/lib/motion'

export function Navbar() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const isProjectPage = pathname.startsWith('/projects/')
  const activeSection = useActiveSection(isHomePage)
  const { navigateToSection, scrollToElement } = useSmoothScroll()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const drawerCloseRef = useRef<HTMLButtonElement>(null)

  useLockBodyScroll(mobileOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHomePage) return

    const syncHash = () => {
      const hash = window.location.hash.replace('#', '') as SectionId
      if (hash) {
        requestAnimationFrame(() => scrollToElement(hash, false))
      }
    }

    syncHash()
    window.addEventListener('popstate', syncHash)
    return () => window.removeEventListener('popstate', syncHash)
  }, [isHomePage, scrollToElement])

  useEffect(() => {
    if (!mobileOpen) return
    drawerCloseRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    setMobileOpen(false)
    if (isHomePage) {
      event.preventDefault()
      navigateToSection(id)
    }
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-200',
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md shadow-xs'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container className="flex h-16 sm:h-[72px] items-center justify-between gap-2 sm:gap-3">
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2.5 min-w-0 group"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)] font-display text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-transform group-hover:scale-105">
            ME
          </span>
          <span className="truncate font-display text-sm sm:text-base font-bold tracking-tight text-[var(--text-primary)]">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {primaryNavItems.map((item) => {
            const isActive =
              (isHomePage && activeSection === item.id) ||
              (isProjectPage && item.id === 'projects')

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative rounded-lg px-2.5 xl:px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap',
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={MOTION_SPRINGS.snappy}
                    className="absolute inset-0 -z-10 rounded-lg bg-[var(--accent-soft)]"
                  />
                ) : null}
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <CommandPalette />
          <ThemeToggle className="hidden sm:inline-flex" />

          <Button asChild variant="secondary" size="sm" className="hidden md:inline-flex">
            <Link href={siteConfig.cv.previewRoute}>
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </Link>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden cursor-pointer hover:border-[var(--accent-border)]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen ? (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: MOTION_DURATIONS.fast }}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: MOTION_DURATIONS.base, ease: MOTION_EASING.outExpo }}
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <span className="font-display text-base font-bold text-[var(--text-primary)]">
                  Navigation
                </span>
                <button
                  ref={drawerCloseRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="mt-4 flex flex-1 flex-col gap-1.5 overflow-y-auto">
                {primaryNavItems.map((item, idx) => {
                  const isActive =
                    (isHomePage && activeSection === item.id) ||
                    (isProjectPage && item.id === 'projects')

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.04 + idx * 0.03,
                        duration: MOTION_DURATIONS.fast,
                        ease: MOTION_EASING.outExpo,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={cn(
                          'flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]',
                        )}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              <div className="mt-4 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">Theme</span>
                  <ThemeToggle />
                </div>
                <Button asChild className="w-full" size="md">
                  <Link href={siteConfig.cv.previewRoute} onClick={() => setMobileOpen(false)}>
                    <FileText className="h-4 w-4" />
                    <span>View Resume / CV</span>
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
