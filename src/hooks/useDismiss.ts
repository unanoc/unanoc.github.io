import { useEffect, useRef } from 'react'

export function useDismiss(active: boolean, onDismiss: () => void, isInside: (target: Element) => boolean) {
  const handlers = useRef({ onDismiss, isInside })

  useEffect(() => {
    handlers.current = { onDismiss, isInside }
  })

  useEffect(() => {
    if (!active) return
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Element && handlers.current.isInside(e.target)) return
      handlers.current.onDismiss()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handlers.current.onDismiss()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [active])
}
