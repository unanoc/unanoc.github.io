import { siteApi } from '@/config'

export async function fetchSiteApi(path: string, signal: AbortSignal): Promise<unknown> {
  const res = await fetch(`${siteApi.baseUrl}${path}`, { signal })

  return res.ok ? res.json() : null
}
