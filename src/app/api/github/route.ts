import { NextResponse } from 'next/server'
import { fetchGitHubSummary } from '@/services/github.service'

export async function GET() {
  const summary = await fetchGitHubSummary()
  return NextResponse.json(
    { ok: true, data: summary },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    },
  )
}
