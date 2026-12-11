import { siGithub, siInstagram, siTelegram, siX, siYoutube } from 'simple-icons'
import type { SocialKind } from '@/types/content'

const PATHS: Record<SocialKind, string> = {
  x: siX.path,
  github: siGithub.path,
  youtube: siYoutube.path,
  instagram: siInstagram.path,
  telegram: siTelegram.path,
}

export function BrandIcon({ kind }: { kind: SocialKind }) {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
      <path d={PATHS[kind]} />
    </svg>
  )
}
