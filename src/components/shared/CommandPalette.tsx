'use client'

import * as DialogPrimitive from '@radix-ui/react-dialog'
import {
  ArrowRight,
  Command,
  FileText,
  FolderGit2,
  Hash,
  Monitor,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { useEffect, useMemo, useState } from 'react'
import { primaryNavItems } from '@/config/navigation.config'
import { siteConfig } from '@/config/site.config'
import { projectsData } from '@/data/projects.data'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { cn } from '@/lib/cn'

interface PaletteItem {
  id: string
  group: 'Sections' | 'Projects' | 'Actions' | 'Theme'
  label: string
  hint?: string
  onSelect: () => void
  icon: typeof Hash
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const router = useRouter()
  const { setTheme } = useTheme()
  const { navigateToSection } = useSmoothScroll()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const items = useMemo<PaletteItem[]>(() => {
    const sectionItems: PaletteItem[] = [
      ...primaryNavItems.map((nav) => ({
        id: `section-${nav.id}`,
        group: 'Sections' as const,
        label: nav.label,
        hint: nav.href,
        icon: Hash,
        onSelect: () => navigateToSection(nav.id),
      })),
      {
        id: 'section-education',
        group: 'Sections' as const,
        label: 'Education & Certifications',
        hint: '/#education',
        icon: Hash,
        onSelect: () => navigateToSection('education'),
      },
      {
        id: 'section-insights',
        group: 'Sections' as const,
        label: 'Technical Insights',
        hint: '/#insights',
        icon: Hash,
        onSelect: () => navigateToSection('insights'),
      },
    ]

    const projectItems: PaletteItem[] = projectsData.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects',
      label: project.title,
      hint: `/projects/${project.slug}`,
      icon: FolderGit2,
      onSelect: () => router.push(`/projects/${project.slug}`),
    }))

    const actionItems: PaletteItem[] = [
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'View CV / Resume Page',
        hint: siteConfig.cv.previewRoute,
        icon: FileText,
        onSelect: () => router.push(siteConfig.cv.previewRoute),
      },
    ]

    const themeItems: PaletteItem[] = [
      {
        id: 'theme-light',
        group: 'Theme',
        label: 'Switch to Light Theme',
        icon: Sun,
        onSelect: () => setTheme('light'),
      },
      {
        id: 'theme-dark',
        group: 'Theme',
        label: 'Switch to Dark Theme',
        icon: Moon,
        onSelect: () => setTheme('dark'),
      },
      {
        id: 'theme-system',
        group: 'Theme',
        label: 'Switch to System Theme',
        icon: Monitor,
        onSelect: () => setTheme('system'),
      },
    ]

    return [...sectionItems, ...projectItems, ...actionItems, ...themeItems]
  }, [navigateToSection, router, setTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)),
    )
  }, [items, query])

  const handleSelect = (item: PaletteItem) => {
    setOpen(false)
    setQuery('')
    item.onSelect()
  }

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filtered.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const target = filtered[activeIndex] ?? filtered[0]
      if (target) handleSelect(target)
    }
  }

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) {
          setQuery('')
          setActiveIndex(0)
        }
      }}
    >
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          aria-label="Open command palette (Ctrl+K)"
          className="hidden sm:inline-flex h-9 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          <Command className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span className="hidden md:inline">Quick Jump</span>
          <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px]">
            Ctrl K
          </kbd>
        </button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs" />
        <DialogPrimitive.Content
          aria-label="Command palette"
          className="fixed left-1/2 top-[14%] z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl focus:outline-none"
        >
          <DialogPrimitive.Title className="sr-only">
            Quick navigation command palette
          </DialogPrimitive.Title>
          <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActiveIndex(0)
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Jump to section, project, CV, or theme..."
              aria-label="Search commands"
              className="w-full min-w-0 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <kbd className="shrink-0 rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
              ESC
            </kbd>
          </div>

          <ul
            role="listbox"
            aria-label="Command results"
            className="max-h-[56dvh] overflow-y-auto p-2 space-y-1"
          >
            {filtered.length === 0 ? (
              <li className="px-4 py-6 text-center text-sm text-[var(--text-secondary)]">
                No matching commands for &ldquo;{query}&rdquo;.
              </li>
            ) : (
              filtered.map((item, idx) => {
                const Icon = item.icon
                const selected = idx === activeIndex
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer',
                        selected
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]',
                      )}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0 text-xs text-[var(--text-muted)]">
                        <span>{item.group}</span>
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
