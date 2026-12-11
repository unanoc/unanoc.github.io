import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export const ICON_BUTTON = 'grid size-8 place-items-center rounded-md text-faint transition hover:bg-elevated hover:text-ink'

export function IconButton({ className, ...rest }: ComponentProps<'button'>) {
  return <button type="button" className={cn(ICON_BUTTON, className)} {...rest} />
}
