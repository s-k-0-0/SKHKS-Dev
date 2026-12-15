'use client'

import { type PointerEvent, type ReactNode, useState } from 'react'

type Position = { x: number; y: number }

export function CursorLabel({ children, label = 'View project' }: { children: ReactNode; label?: string }) {
  const [position, setPosition] = useState<Position | null>(null)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const isMouse = event.pointerType === 'mouse'
    const isOverLabelledItem = event.target instanceof Element && event.target.closest('[data-cursor-label]') !== null
    setPosition(isMouse && isOverLabelledItem ? { x: event.clientX, y: event.clientY } : null)
  }

  return (
    <div onPointerMove={handlePointerMove} onPointerLeave={() => setPosition(null)}>
      {children}
      {position && (
        <span
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-ink px-4 py-2 text-xs font-semibold tracking-wide text-sun shadow-lg"
          style={{ transform: `translate(${position.x + 16}px, ${position.y + 16}px)` }}
        >
          {label}
        </span>
      )}
    </div>
  )
}
