import { useEffect, useState } from 'react'
import { fetchSiteApi } from '@/lib/site-api'
import { DAY_MS } from '@/lib/units'

export type ActivityDay = { date: string; count: number; level: number }

export type Activity = { status: 'loading'; days: ActivityDay[] } | { status: 'ready'; days: ActivityDay[]; total: number } | { status: 'error' }

const PLACEHOLDER_DAYS = 371

function placeholderDays(): ActivityDay[] {
  const start = Date.now() - (PLACEHOLDER_DAYS - 1) * DAY_MS

  return Array.from({ length: PLACEHOLDER_DAYS }, (_, i) => ({
    date: new Date(start + i * DAY_MS).toISOString().slice(0, 10),
    count: 0,
    level: 0,
  }))
}

function isActivityDay(d: unknown): d is ActivityDay {
  const day = d as Partial<ActivityDay> | null

  return typeof day?.date === 'string' && typeof day.count === 'number' && typeof day.level === 'number'
}

function parse(body: unknown): Activity {
  const b = body as { days?: unknown; totalContributions?: unknown } | null
  if (!Array.isArray(b?.days) || typeof b.totalContributions !== 'number') return { status: 'error' }
  const days = b.days.filter(isActivityDay)

  return days.length > 0 ? { status: 'ready', days, total: b.totalContributions } : { status: 'error' }
}

export function useGithubActivity(): Activity {
  const [activity, setActivity] = useState<Activity>(() => ({ status: 'loading', days: placeholderDays() }))

  useEffect(() => {
    const ctrl = new AbortController()
    fetchSiteApi('/v1/github/activity', ctrl.signal)
      .then((body) => setActivity(parse(body)))
      .catch(() => {
        if (!ctrl.signal.aborted) setActivity({ status: 'error' })
      })

    return () => ctrl.abort()
  }, [])

  return activity
}
