import type { MDXComponents } from 'mdx/types'
import * as React from 'react'

export const mdxComponents: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-10 mb-4 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] scroll-mt-24">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-7 mb-3 font-display text-lg font-bold text-[var(--text-primary)]">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mb-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="mb-5 list-disc space-y-2 pl-5 text-sm sm:text-base text-[var(--text-secondary)]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-5 list-decimal space-y-2 pl-5 text-sm sm:text-base text-[var(--text-secondary)]">
      {children}
    </ol>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>
  ),
  code: ({ children, className }) => {
    const isBlock = Boolean(className)
    if (isBlock) {
      return <code className="font-mono text-xs sm:text-sm text-[#E9D5FF]">{children}</code>
    }
    return (
      <code className="rounded-md bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-xs sm:text-sm text-[var(--accent-primary)]">
        {children}
      </code>
    )
  },
  pre: ({ children }: { children?: React.ReactNode }) => (
    <div className="my-6 w-full max-w-full overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[#0f0e17] p-4 shadow-sm">
      <pre className="min-w-0 font-mono text-xs sm:text-sm leading-relaxed text-[#f4f4f8]">
        {children}
      </pre>
    </div>
  ),
}
