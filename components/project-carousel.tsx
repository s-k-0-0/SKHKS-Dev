'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Children, type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const SWIPE_THRESHOLD_PX = 50

export function ProjectCarousel({ children, labels }: { children: ReactNode; labels: string[] }) {
  const slides = Children.toArray(children)
  const count = slides.length
  const [active, setActive] = useState(0)
  const dragStart = useRef<number | null>(null)

  const go = (index: number) => setActive(((index % count) + count) % count)

  function relativeOffset(index: number) {
    let offset = index - active
    if (offset > count / 2) offset -= count
    if (offset < -count / 2) offset += count
    return offset
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') go(active + 1)
    if (event.key === 'ArrowLeft') go(active - 1)
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (dragStart.current === null) return
    const delta = event.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return
    go(delta < 0 ? active + 1 : active - 1)
  }

  const buttonClass =
    'flex size-11 items-center justify-center rounded-full border-2 border-ink bg-sun text-ink shadow-[3px_3px_0_0] shadow-ink transition-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink'

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="More projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="flex flex-col items-center gap-8 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <div
        onPointerDown={(event) => {
          dragStart.current = event.clientX
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStart.current = null
        }}
        className="grid w-full touch-pan-y overflow-x-clip py-6 [grid-template-areas:'stack'] [perspective:1400px]"
      >
        {slides.map((slide, index) => {
          const offset = relativeOffset(index)
          const distance = Math.abs(offset)
          const isActive = offset === 0
          return (
            <div
              key={labels[index]}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${labels[index]}`}
              aria-hidden={!isActive}
              className={cn(
                'relative mx-auto w-[min(24rem,80vw)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] [grid-area:stack]',
                isActive ? 'z-20' : 'z-10',
              )}
              style={{
                transform: `translateX(${offset * 68}%) translateZ(${-distance * 180}px) rotateY(${-offset * 32}deg) scale(${1 - distance * 0.08})`,
                opacity: distance > 1 ? 0 : isActive ? 1 : 0.55,
                filter: isActive ? 'none' : 'saturate(0.6)',
              }}
            >
              <div inert={!isActive} className="h-full">
                {slide}
              </div>
              {!isActive && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => go(index)}
                  className="absolute inset-0 cursor-pointer rounded-2xl"
                />
              )}
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-5">
        <button type="button" onClick={() => go(active - 1)} className={buttonClass} aria-label="Previous project">
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <div className="flex items-center gap-2">
          {labels.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => go(index)}
              aria-label={`Show ${label}`}
              aria-current={index === active}
              className={cn(
                'h-2.5 rounded-full bg-ink transition-[width,opacity] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink',
                index === active ? 'w-8 opacity-100' : 'w-2.5 opacity-30 hover:opacity-60',
              )}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(active + 1)} className={buttonClass} aria-label="Next project">
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {`Showing project ${active + 1} of ${count}: ${labels[active]}`}
      </p>
    </div>
  )
}
