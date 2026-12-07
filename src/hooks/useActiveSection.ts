'use client'

import { useEffect, useState } from 'react'
import { allSectionIds, type SectionId } from '@/config/navigation.config'

/**
 * Tracks the currently visible section on the main portfolio page using IntersectionObserver.
 * Keeps browser history clean (passive scroll does not pushState).
 */
export function useActiveSection(enabled: boolean): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('home')

  useEffect(() => {
    if (!enabled) return

    const elements = allSectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const visibleRatios = new Map<SectionId, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        let bestId: SectionId = activeSection
        let bestScore = -1

        for (const id of allSectionIds) {
          const score = visibleRatios.get(id) ?? 0
          if (score > bestScore && score > 0) {
            bestScore = score
            bestId = id
          }
        }

        if (bestScore > 0) {
          setActiveSection(bestId)
        }
      },
      {
        rootMargin: '-88px 0px -45% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    const handleHashSync = () => {
      const hash = window.location.hash.replace('#', '') as SectionId
      if (allSectionIds.includes(hash)) {
        setActiveSection(hash)
      }
    }

    window.addEventListener('hashchange', handleHashSync)
    window.addEventListener('popstate', handleHashSync)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', handleHashSync)
      window.removeEventListener('popstate', handleHashSync)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled])

  return activeSection
}
