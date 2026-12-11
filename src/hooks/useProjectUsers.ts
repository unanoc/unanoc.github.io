import { useEffect, useState } from 'react'
import { fetchSiteApi } from '@/lib/site-api'
import type { Project } from '@/types/content'

type Users = Record<string, number>

type ProjectStats = { project?: unknown; metrics?: { users?: unknown } }

function usersBySlug(body: unknown): Users {
  const list = (body as { projects?: unknown } | null)?.projects
  if (!Array.isArray(list)) return {}

  return Object.fromEntries(
    list.flatMap((p: ProjectStats) => (typeof p?.project === 'string' && typeof p.metrics?.users === 'number' ? [[p.project, p.metrics.users]] : [])),
  )
}

function fallbackUsers(projects: Project[]): Users {
  return Object.fromEntries(projects.flatMap((p) => (p.users === undefined ? [] : [[p.slug, p.users]])))
}

export function useProjectUsers(projects: Project[]) {
  const [users, setUsers] = useState(() => fallbackUsers(projects))

  useEffect(() => {
    const ctrl = new AbortController()
    fetchSiteApi('/v1/projects/stats', ctrl.signal)
      .then((body) => setUsers((prev) => ({ ...prev, ...usersBySlug(body) })))
      .catch(() => undefined)

    return () => ctrl.abort()
  }, [projects])

  return users
}
