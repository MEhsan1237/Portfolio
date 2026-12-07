/**
 * Privacy-conscious, cookie-free analytics abstraction.
 * Ready to connect to Vercel Analytics or Plausible without adding client trackers by default.
 */
export function trackPortfolioEvent(
  eventName: string,
  metadata?: Record<string, string | number | boolean>,
): void {
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== 'true') {
    return
  }

  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    console.debug('[Analytics]', eventName, metadata)
  }
}
