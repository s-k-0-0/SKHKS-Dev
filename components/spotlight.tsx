'use client'

import { type PointerEvent, type ReactNode, useRef } from 'react'
import { cn } from '@/lib/utils'

export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const node = ref.current
    if (!node || event.pointerType !== 'mouse') return

    const rect = node.getBoundingClientRect()
    node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <div ref={ref} onPointerMove={handlePointerMove} className={cn('group/spot relative isolate', className)}>
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      />
      {children}
    </div>
  )
}
