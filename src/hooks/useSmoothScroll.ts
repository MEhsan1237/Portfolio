'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useCallback } from 'react'
import { STICKY_HEADER_OFFSET } from '@/constants/breakpoints'
import type { SectionId } from '@/config/navigation.config'

/**
 * Smoothly scrolls to a semantic section ID on `/` with sticky-header compensation
 * and reduced-motion respect, or navigates cleanly from sub-routes (`/projects/[slug]`).
 */
export function useSmoothScroll() {
  const pathname = usePathname()
  const router = useRouter()

  const scrollToElement = useCallback((id: SectionId, pushHash = true) => {
    const target = document.getElementById(id)
    if (!target) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = target.getBoundingClientRect().top + window.scrollY - STICKY_HEADER_OFFSET

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })

    if (pushHash) {
      const nextHash = id === 'home' ? '/' : `/#${id}`
      if (window.location.pathname === '/' && window.location.hash !== `#${id}`) {
        window.history.pushState(null, '', nextHash)
      }
    }
  }, [])

  const navigateToSection = useCallback(
    (id: SectionId) => {
      if (pathname === '/') {
        scrollToElement(id, true)
      } else {
        router.push(id === 'home' ? '/' : `/#${id}`)
      }
    },
    [pathname, router, scrollToElement],
  )

  return { navigateToSection, scrollToElement }
}
