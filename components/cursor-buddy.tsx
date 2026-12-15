'use client'

import { useEffect, useRef } from 'react'

const FOLLOW_EASE = 0.14
const OFFSET = 22

export function CursorBuddy() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!node || !canHover) return

    const target = { x: -100, y: -100 }
    const current = { x: -100, y: -100 }
    let scale = 1
    let targetScale = 1
    let frame = 0
    let hasMoved = false

    const tick = () => {
      const dx = target.x - current.x
      current.x += dx * FOLLOW_EASE
      current.y += (target.y - current.y) * FOLLOW_EASE
      scale += (targetScale - scale) * 0.2
      const tilt = Math.max(-28, Math.min(28, dx * 0.6))
      node.style.transform = `translate3d(${current.x + OFFSET}px, ${current.y + OFFSET}px, 0) rotate(${tilt}deg) scale(${scale})`
      frame = requestAnimationFrame(tick)
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      target.x = event.clientX
      target.y = event.clientY
      const element = event.target instanceof Element ? event.target : null
      targetScale = element?.closest('[data-cursor-label]') ? 0 : element?.closest('a, button') ? 1.35 : 1
      if (!hasMoved) {
        hasMoved = true
        current.x = target.x
        current.y = target.y
        node.style.opacity = '1'
      }
    }
    const handleLeave = () => {
      node.style.opacity = '0'
      hasMoved = false
    }

    frame = requestAnimationFrame(tick)
    window.addEventListener('pointermove', handleMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', handleLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] -mt-5 -ml-5 opacity-0 transition-opacity duration-300 will-change-transform"
    >
      <img
        src="/images/developer-icon.png"
        alt=""
        width={40}
        height={40}
        className="size-10 rounded-xl border-2 border-ink shadow-[3px_3px_0_0] shadow-ink"
      />
    </div>
  )
}
