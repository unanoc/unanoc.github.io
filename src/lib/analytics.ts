import type { PostHog } from 'posthog-js'
import { analytics } from '@/config'

const LINK_CLICKED_EVENT = 'site_link_clicked'
const LABEL_MAX_LENGTH = 60

function isProductionHost() {
  return analytics.productionHosts.includes(location.hostname)
}

function trackOutboundClicks(posthog: PostHog) {
  document.addEventListener(
    'click',
    (e) => {
      const link = (e.target as Element | null)?.closest?.('a[href]')
      if (!(link instanceof HTMLAnchorElement)) return
      const url = new URL(link.href, location.href)
      if (url.host === location.host || !url.protocol.startsWith('http')) return
      posthog.capture(
        LINK_CLICKED_EVENT,
        {
          destination: url.host,
          href: url.href,
          campaign: url.searchParams.get('ref') ?? url.searchParams.get('ct') ?? undefined,
          label: link.getAttribute('aria-label') ?? link.textContent?.trim().slice(0, LABEL_MAX_LENGTH),
        },
        { transport: 'sendBeacon' },
      )
    },
    { capture: true },
  )
}

export async function initAnalytics() {
  if (!isProductionHost()) return
  const { default: posthog } = await import('posthog-js')
  posthog.init(analytics.posthogKey, {
    api_host: analytics.posthogHost,
    defaults: '2026-08-30',
    person_profiles: 'never',
    autocapture: false,
    disable_session_recording: true,
    disable_surveys: true,
  })
  posthog.register({ site: analytics.site })
  trackOutboundClicks(posthog)
}
