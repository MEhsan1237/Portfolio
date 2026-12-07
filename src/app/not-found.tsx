import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-xl text-center">
        <p className="font-mono text-sm font-semibold text-[var(--accent-primary)]">404</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
          The project or article you are looking for does not exist or may have moved.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild>
            <Link href="/">Back to Portfolio</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/#projects">View Projects</Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
