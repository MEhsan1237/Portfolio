import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export interface BreadcrumbItem {
  label: string
  href?: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 min-w-0">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5 min-w-0">
              {idx > 0 ? <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" /> : null}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-[var(--accent-primary)] transition-colors truncate"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="font-medium text-[var(--text-primary)] truncate"
                >
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
