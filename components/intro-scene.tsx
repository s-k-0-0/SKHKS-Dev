'use client'

import { useRef } from 'react'
import { DotMatrixScreen } from '@/components/dot-matrix-screen'
import { easeInOutCubic, easeOutCubic, range, useScrollProgress } from '@/hooks/use-scroll-progress'

const terminalLines = [
  { prompt: '>', text: 'booting skhks.dev' },
  { prompt: '>', text: 'kotlin + compose ✓' },
  { prompt: '>', text: 'offline-first, battery-light ✓' },
  { prompt: '>', text: 'live on Google Play ✓' },
  { prompt: '>', text: 'verdict: let’s build' },
]

const LINES_START = 0.06
const LINE_STEP = 0.035

export function IntroScene() {
  const sectionRef = useRef<HTMLElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)

  useScrollProgress(
    sectionRef,
    (progress) => {
      progressRef.current = progress
      const section = sectionRef.current
      const phone = phoneRef.current
      const screen = screenRef.current
      if (!section || !phone || !screen) return

      const lift = easeOutCubic(range(progress, 0, 0.3))
      const zoom = easeInOutCubic(range(progress, 0.6, 0.92))
      section.style.setProperty('--handoff', range(progress, 0.24, 0.32).toFixed(4))
      const zoomMax =
        Math.max(window.innerWidth / screen.offsetWidth, window.innerHeight / screen.offsetHeight) * 1.15 - 1

      section.style.setProperty('--p', progress.toFixed(4))
      section.style.setProperty('--title', range(progress, 0, 0.22).toFixed(4))
      section.style.setProperty('--zoom', zoom.toFixed(4))
      section.style.setProperty('--cover', range(progress, 0.86, 0.97).toFixed(4))

      const tilt = 1 - lift
      phone.style.transform = [
        `translateY(${(tilt * 14).toFixed(2)}vh)`,
        `rotateX(${(tilt * 66).toFixed(2)}deg)`,
        `rotateZ(${(tilt * -22).toFixed(2)}deg)`,
        `scale(${((0.74 + lift * 0.26) * (1 + zoom * zoomMax)).toFixed(4)})`,
      ].join(' ')
    },
  )

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative h-[280svh] bg-paper"
      style={{ '--p': 0, '--title': 0, '--zoom': 0, '--cover': 0, '--handoff': 0 } as React.CSSProperties}
    >
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden bg-[linear-gradient(to_right,rgb(43_27_61/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(43_27_61/0.07)_1px,transparent_1px)] bg-[size:44px_44px]">
        <div
          className="absolute top-8 left-6 z-10 flex flex-col text-ink sm:top-12 sm:left-12"
          style={{
            opacity: 'calc(1 - var(--title))',
            transform: 'translateY(calc(var(--title) * -48px))',
          }}
        >
          <p className="text-sm font-semibold tracking-[0.3em] uppercase">This is</p>
          <p className="font-display text-4xl leading-[0.95] tracking-tight text-balance sm:text-6xl">
            Shree Krishna&apos;s
            <br />
            portfolio
          </p>
        </div>

        <div className="relative [perspective:1200px]">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 h-10 w-56 -translate-x-1/2 translate-y-[16rem] rounded-[50%] bg-ink/25 blur-2xl"
            style={{ opacity: 'calc((1 - var(--zoom)) * (0.4 + var(--title) * 0.6))' }}
          />
          <div ref={phoneRef} className="relative will-change-transform [transform-style:preserve-3d]">
            <div className="rounded-[2.6rem] bg-[#0b0712] p-2.5 shadow-2xl shadow-ink/40 ring-1 ring-ink/20">
              <div
                ref={screenRef}
                className="relative aspect-[9/19] w-[min(15rem,62vw)] overflow-hidden rounded-[2.1rem] bg-ink"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-1/2 size-3 -translate-x-1/2 rounded-full bg-black ring-1 ring-sun/10"
                />
                <DotMatrixScreen progressRef={progressRef} />
                <div
                  className="relative flex h-full flex-col gap-1.5 px-4 pt-12 text-[0.7rem] leading-relaxed text-sun"
                  style={{
                    opacity: 'calc(1 - var(--handoff))',
                    filter: 'blur(calc(var(--handoff) * 6px))',
                  }}
                >
                  <p className="mb-2 text-[0.6rem] tracking-[0.3em] text-sun/60 uppercase">skhks · terminal</p>
                  {terminalLines.map((line, index) => (
                    <p
                      key={line.text}
                      className="flex gap-2"
                      style={{
                        opacity: `clamp(0, (var(--p) - ${LINES_START + index * LINE_STEP}) * 30, 1)`,
                      }}
                    >
                      <span className="text-sun/50">{line.prompt}</span>
                      <span>{line.text}</span>
                    </p>
                  ))}
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-block h-3.5 w-2 animate-pulse bg-sun"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-[0.3em] text-ink/60 uppercase"
          style={{ opacity: 'calc(1 - var(--p) * 8)' }}
        >
          Scroll
        </p>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: 'var(--cover)' }} />
      </div>
    </section>
  )
}
