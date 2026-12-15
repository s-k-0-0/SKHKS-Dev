'use client'

import { type RefObject, useEffect, useRef } from 'react'
import { easeOutCubic, range } from '@/hooks/use-scroll-progress'

type Particle = {
  tx: number
  ty: number
  sx: number
  sy: number
  size: number
  delay: number
}

const COLUMNS = 30
const SOURCE = '/images/developer-icon.png'

const easeInCubic = (t: number) => t * t * t

function buildParticles(image: HTMLImageElement, width: number, height: number): Particle[] {
  const cell = width / COLUMNS
  const rows = Math.floor(height / cell)
  const sampler = document.createElement('canvas')
  sampler.width = COLUMNS
  sampler.height = rows
  const context = sampler.getContext('2d', { willReadFrequently: true })
  if (!context) return []

  const side = Math.min(COLUMNS, rows) * 0.92
  const offsetX = (COLUMNS - side) / 2
  const offsetY = rows * 0.5 - side / 2
  context.drawImage(image, offsetX, offsetY, side, side)
  const { data } = context.getImageData(0, 0, COLUMNS, rows)

  const particles: Particle[] = []
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const index = (row * COLUMNS + column) * 4
      const alpha = data[index + 3] / 255
      const luminance = (0.299 * data[index] + 0.587 * data[index + 1] + 0.114 * data[index + 2]) / 255
      const strength = alpha * luminance
      if (strength < 0.18) continue
      const angle = Math.random() * Math.PI * 2
      const distance = (0.8 + Math.random() * 1.4) * Math.max(width, height)
      particles.push({
        tx: (column + 0.5) * cell,
        ty: (row + 0.5) * cell,
        sx: (column + 0.5) * cell + Math.cos(angle) * distance,
        sy: (row + 0.5) * cell + Math.sin(angle) * distance,
        size: cell * 0.46 * Math.min(1, 0.35 + strength),
        delay: Math.random(),
      })
    }
  }
  return particles
}

export function DotMatrixScreen({ progressRef }: { progressRef: RefObject<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    let particles: Particle[] = []
    let width = 0
    let height = 0
    let frame = 0
    let running = false
    const pointer = { x: -9999, y: -9999 }
    const image = new Image()
    image.crossOrigin = 'anonymous'

    const color = getComputedStyle(canvas).color

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (image.complete && image.naturalWidth) particles = buildParticles(image, width, height)
    }

    const draw = (time: number) => {
      frame = running ? requestAnimationFrame(draw) : 0
      const progress = progressRef.current ?? 0
      context.clearRect(0, 0, width, height)
      if (progress < 0.24 || !particles.length) return

      const explode = easeInCubic(range(progress, 0.7, 0.96))
      const centerX = width / 2
      const centerY = height / 2
      const seconds = time / 1000
      context.fillStyle = color

      for (const particle of particles) {
        const assemble = easeOutCubic(range(progress, 0.26 + particle.delay * 0.12, 0.5 + particle.delay * 0.1))
        if (assemble <= 0) continue

        let x = particle.sx + (particle.tx - particle.sx) * assemble
        let y = particle.sy + (particle.ty - particle.sy) * assemble

        const dx = x - pointer.x
        const dy = y - pointer.y
        const distance = Math.hypot(dx, dy)
        const radius = width * 0.28
        if (distance < radius && distance > 0.01) {
          const push = (1 - distance / radius) ** 2 * width * 0.12
          x += (dx / distance) * push
          y += (dy / distance) * push
        }

        if (explode > 0) {
          x += (x - centerX) * explode * (1.5 + particle.delay * 2)
          y += (y - centerY) * explode * (1.5 + particle.delay * 2)
        }

        const wave = 1 + 0.28 * Math.sin(seconds * 2.4 + particle.tx * 0.06 + particle.ty * 0.045)
        const size = particle.size * wave * (0.4 + assemble * 0.6) * (1 - explode * 0.6)
        context.globalAlpha = Math.min(1, assemble * 1.4) * (1 - explode * 0.85)
        context.fillRect(x - size / 2, y - size / 2, size, size)
      }
      context.globalAlpha = 1
    }

    const start = () => {
      if (running) return
      running = true
      frame = requestAnimationFrame(draw)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
      frame = 0
    }

    image.onload = resize
    image.src = SOURCE

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    visibility.observe(canvas)

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * width
      pointer.y = ((event.clientY - rect.top) / rect.height) * height
    }
    const onPointerLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)

    return () => {
      stop()
      resizeObserver.disconnect()
      visibility.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [progressRef])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full text-sun" />
}
