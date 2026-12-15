'use client'

import { useEffect, useRef, useState } from 'react'
import { ProcessVisual } from '@/components/process-visual'
import { processSteps } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function ProcessSteps() {
  const [activeIndex, setActiveIndex] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveIndex(Number(entry.target.getAttribute('data-index')))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    stepRefs.current.forEach((node) => node && observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
      <ol className="flex min-w-0 flex-col">
        {processSteps.map((step, index) => {
          const isActive = index === activeIndex
          return (
            <li
              key={step.title}
              ref={(node) => {
                stepRefs.current[index] = node
              }}
              data-index={index}
              className="relative flex flex-col justify-center gap-6 border-t-2 border-ink py-10 last:border-b-2 sm:pl-6 lg:min-h-[60svh]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-0 left-0 h-full w-1 origin-top bg-ink transition-transform duration-700 ease-out',
                  isActive ? 'scale-y-100' : 'scale-y-0',
                )}
              />
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-[4rem_minmax(0,1fr)]">
                <span
                  aria-hidden="true"
                  className={cn(
                    'font-display text-5xl transition-[color,transform] duration-500',
                    isActive ? 'translate-x-0 text-ink' : '-translate-x-1 text-ink/30',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div
                  className={cn('flex flex-col gap-2 transition-opacity duration-500', isActive ? 'opacity-100' : 'opacity-50')}
                >
                  <h3 className="font-display text-2xl tracking-tight sm:text-3xl">{step.title}</h3>
                  <p className="max-w-xl leading-relaxed text-ink/85">{step.description}</p>
                </div>
              </div>
              <div className="aspect-[4/3] w-full lg:hidden">
                <ProcessVisual index={index} active={isActive} />
              </div>
            </li>
          )
        })}
      </ol>
      <div aria-hidden="true" className="hidden lg:block">
        <div className="sticky top-[calc(50svh-15rem)] grid h-[30rem] [grid-template-areas:'stack']">
          {processSteps.map((step, index) => {
            const offset = index - activeIndex
            return (
              <div
                key={step.title}
                className="transition-[clip-path,transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] [grid-area:stack]"
                style={{
                  clipPath: offset === 0 ? 'inset(0% 0% 0% 0% round 1rem)' : offset > 0 ? 'inset(100% 0% 0% 0% round 1rem)' : 'inset(0% 0% 100% 0% round 1rem)',
                  transform: `scale(${offset === 0 ? 1 : 0.92}) rotate(${offset === 0 ? 0 : offset * 3}deg)`,
                  opacity: offset === 0 ? 1 : 0.4,
                }}
              >
                <ProcessVisual index={index} active={offset === 0} />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
