'use client'

import { Fragment, useEffect, useRef, useState } from 'react'

const WORD_DELAY_MS = 70

export function MaskText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsVisible(true)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const words = text.split(' ')

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" data-visible={isVisible} className="group/mask">
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span
                className="inline-block translate-y-[110%] rotate-[4deg] transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-data-[visible=true]/mask:translate-y-0 group-data-[visible=true]/mask:rotate-0"
                style={{ transitionDelay: `${index * WORD_DELAY_MS}ms` }}
              >
                {word}
              </span>
            </span>
            {index < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </>
  )
}
