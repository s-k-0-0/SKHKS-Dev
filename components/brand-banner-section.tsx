'use client'

import Image from 'next/image'
import { type CSSProperties, useRef } from 'react'
import { easeOutCubic, range, useScrollProgress } from '@/hooks/use-scroll-progress'
import { cn } from '@/lib/utils'

type Pose = { x: number; y: number; r: number }
type PileItem = { id: string; start: Pose; end: Pose; className: string }

const pile: (PileItem & { kind: 'image'; src: string; alt: string; width: number; height: number })[] = [
  {
    id: 'remember',
    kind: 'image',
    src: '/images/remember-me-feature.png',
    alt: 'Remember Me feature graphic: Their big day. Your little nudge.',
    width: 1024,
    height: 500,
    start: { x: -78, y: -46, r: -24 },
    end: { x: -20, y: -9, r: -7 },
    className: 'w-[clamp(10rem,42vmin,22rem)] z-10',
  },
  {
    id: 'icon',
    kind: 'image',
    src: '/images/developer-icon.png',
    alt: 'SKHKS logo',
    width: 512,
    height: 512,
    start: { x: 80, y: -44, r: 30 },
    end: { x: 25, y: -14, r: 9 },
    className: 'w-[clamp(5rem,18vmin,9rem)] z-20',
  },
  {
    id: 'banner',
    kind: 'image',
    src: '/images/developer-banner.png',
    alt: 'SKHKS independent development banner with the tagline Simplifying Your Daily Needs',
    width: 1024,
    height: 576,
    start: { x: 6, y: 70, r: 14 },
    end: { x: 0, y: 4, r: -2 },
    className: 'w-[clamp(14rem,60vmin,34rem)] z-30',
  },
]

const principles: PileItem[] = [
  { id: 'Simplify.', start: { x: -84, y: 40, r: 26 }, end: { x: -24, y: 22, r: 5 }, className: 'z-40' },
  { id: 'Trust.', start: { x: 4, y: -70, r: -30 }, end: { x: 2, y: 28, r: -4 }, className: 'z-40' },
  { id: 'Repeat.', start: { x: 86, y: 36, r: -18 }, end: { x: 26, y: 20, r: 8 }, className: 'z-40' },
]

function poseStyle({ start, end }: PileItem): CSSProperties {
  return {
    transform: `translate(-50%, -50%) translate(calc((${start.x} + (${end.x} - ${start.x}) * var(--pile)) * 1vmin), calc((${start.y} + (${end.y} - ${start.y}) * var(--pile)) * 1vmin)) rotate(calc((${start.r} + (${end.r} - ${start.r}) * var(--pile)) * 1deg))`,
  }
}

const pileItemClass = 'absolute top-1/2 left-1/2 will-change-transform'

export function BrandBannerSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useScrollProgress(
    sectionRef,
    (progress) => {
      sectionRef.current?.style.setProperty('--pile', easeOutCubic(range(progress, 0.08, 0.55)).toFixed(4))
    },
    { mode: 'through' },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="brand-heading"
      className="relative overflow-hidden"
      style={{ '--pile': 0 } as CSSProperties}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 pt-20">
        <p className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase">Brand</p>
        <h2 id="brand-heading" className="font-display text-4xl tracking-tight text-balance sm:text-5xl">
          Simplifying your daily needs.
        </h2>
      </div>
      <div className="relative h-[clamp(26rem,95vmin,46rem)]">
        {pile.map((item) => (
          <div
            key={item.id}
            className={cn(pileItemClass, 'overflow-hidden rounded-xl shadow-2xl shadow-ink/20 ring-1 ring-ink/10', item.className)}
            style={poseStyle(item)}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1024px) 34rem, 60vw"
              className="h-auto w-full"
            />
          </div>
        ))}
        <ul aria-label="Principles">
          {principles.map((item) => (
            <li
              key={item.id}
              className={cn(
                pileItemClass,
                'rounded-xl border-2 border-ink bg-sun px-5 py-3 font-display text-2xl tracking-tight text-ink shadow-[4px_4px_0_0] shadow-ink sm:px-7 sm:py-4 sm:text-4xl',
                item.className,
              )}
              style={poseStyle(item)}
            >
              {item.id}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
