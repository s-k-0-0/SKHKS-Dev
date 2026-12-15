'use client'

import { useEffect, useRef } from 'react'

const focusAreas = [
  'Android apps',
  'Jetpack Compose',
  'Kotlin',
  'Cloud backends',
  'System-level APIs',
  'Play Store launches',
  'Web apps',
  'Zero-trust design',
]

const BASE_SPEED = 60
const MAX_SKEW = 14

function MarqueeTrack({ hidden }: { hidden: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {focusAreas.map((area) => (
        <li key={area} className="flex items-center">
          <span className="font-display px-8 text-3xl tracking-tight uppercase sm:text-4xl">{area}</span>
          <span aria-hidden="true" className="size-3 rotate-45 bg-ink" />
        </li>
      ))}
    </ul>
  )
}

export function ServicesMarquee() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    let offset = 0
    let velocity = 0
    let direction = 1
    let lastScroll = window.scrollY
    let lastTime = performance.now()
    let frame = 0
    let paused = false

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick)
      const delta = Math.min(0.05, (time - lastTime) / 1000)
      lastTime = time

      const scroll = window.scrollY
      const scrollDelta = scroll - lastScroll
      lastScroll = scroll
      if (scrollDelta !== 0) direction = scrollDelta > 0 ? 1 : -1
      velocity += (scrollDelta / Math.max(delta, 0.001) / 1000 - velocity) * 0.15
      const boost = Math.min(6, Math.abs(velocity) * 1.6)

      if (!paused) offset -= direction * BASE_SPEED * (1 + boost) * delta
      const half = track.scrollWidth / 2
      if (half > 0) offset = ((offset % half) - half) % half

      const skew = Math.max(-MAX_SKEW, Math.min(MAX_SKEW, velocity * -6))
      track.style.transform = `translate3d(${offset.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`
    }

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        lastTime = performance.now()
        lastScroll = window.scrollY
        frame = requestAnimationFrame(tick)
      }
    })
    visibility.observe(section)

    const pause = () => {
      paused = true
    }
    const resume = () => {
      paused = false
    }
    section.addEventListener('pointerenter', pause)
    section.addEventListener('pointerleave', resume)

    return () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      section.removeEventListener('pointerenter', pause)
      section.removeEventListener('pointerleave', resume)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Areas of focus"
      className="overflow-hidden border-y-2 border-ink bg-sun py-5 text-ink [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <MarqueeTrack hidden={false} />
        <MarqueeTrack hidden />
      </div>
    </section>
  )
}
