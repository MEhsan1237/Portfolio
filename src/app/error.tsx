'use client'

import { useEffect } from 'react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-xl text-center">
        <p className="font-mono text-sm font-semibold text-[var(--accent-primary)]">Error</p>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          An unexpected rendering error occurred. You can retry safely below.
        </p>
        <div className="mt-6">
          <Button onClick={reset}>Try Again</Button>
        </div>
      </Container>
    </section>
  )
}
