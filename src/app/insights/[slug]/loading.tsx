import { Container } from '@/components/layout/Container'

export default function InsightLoading() {
  return (
    <div className="py-10 sm:py-16 animate-pulse">
      <Container className="max-w-4xl space-y-6">
        <div className="h-5 w-44 rounded-lg bg-[var(--bg-elevated)]" />
        <div className="h-48 w-full rounded-2xl bg-[var(--bg-elevated)]" />
        <div className="h-96 w-full rounded-2xl bg-[var(--bg-elevated)]" />
      </Container>
    </div>
  )
}
