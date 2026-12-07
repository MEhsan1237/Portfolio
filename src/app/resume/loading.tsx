import { Container } from '@/components/layout/Container'

export default function ResumeLoading() {
  return (
    <div className="py-10 sm:py-16 animate-pulse">
      <Container className="max-w-5xl space-y-6">
        <div className="h-5 w-40 rounded-lg bg-[var(--bg-elevated)]" />
        <div className="h-16 w-80 rounded-xl bg-[var(--bg-elevated)]" />
        <div className="h-[60dvh] w-full rounded-2xl bg-[var(--bg-elevated)]" />
      </Container>
    </div>
  )
}
