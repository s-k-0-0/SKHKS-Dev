'use client'

import { type RefObject, useEffect, useRef } from 'react'

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
export const range = (value: number, start: number, end: number) => clamp01((value - start) / (end - start))

type Options = {
  /** `sticky`: 0 when the element top hits the viewport top, 1 when its bottom hits the viewport bottom. */
  mode?: 'sticky' | 'through'
}

export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number) => void,
  { mode = 'sticky' }: Options = {},
) {
  const callbackRef = useRef(onProgress)
  callbackRef.current = onProgress

  useEffect(() => {
    const node = ref.current
    if (!node) return

    let frame = 0

    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const viewport = window.innerHeight
      const progress =
        mode === 'sticky'
          ? -rect.top / Math.max(1, rect.height - viewport)
          : (viewport - rect.top) / (viewport + rect.height)
      callbackRef.current(clamp01(progress))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ref, mode])
}
