import { Container } from '@/components/layout/Container'

export default function ProjectLoading() {
  return (
    <div className="py-10 sm:py-16 animate-pulse">
      <Container className="space-y-6">
        <div className="h-5 w-48 rounded-lg bg-[var(--bg-elevated)]" />
        <div className="h-64 w-full rounded-2xl bg-[var(--bg-elevated)]" />
        <div className="h-80 w-full rounded-2xl bg-[var(--bg-elevated)]" />
      </Container>
    </div>
  )
}
