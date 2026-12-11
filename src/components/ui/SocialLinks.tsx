import { socials } from '@/config'
import { cn } from '@/lib/cn'
import { BrandIcon } from './BrandIcon'
import { ICON_BUTTON } from './IconButton'

export function SocialIcons({ className }: { className?: string }) {
  return (
    <div className={cn('flex gap-0.5', className)}>
      {socials.map((s) => (
        <a key={s.kind} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className={ICON_BUTTON}>
          <BrandIcon kind={s.kind} />
        </a>
      ))}
    </div>
  )
}
