'use client'

import { type ComponentPropsWithoutRef, type PointerEvent, useRef } from 'react'

const MAGNET_STRENGTH = 0.28

export function MagneticLink(props: ComponentPropsWithoutRef<'a'>) {
  const ref = useRef<HTMLAnchorElement>(null)

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    const node = ref.current
    if (!node || event.pointerType !== 'mouse') return

    const rect = node.getBoundingClientRect()
    const offsetX = (event.clientX - rect.left - rect.width / 2) * MAGNET_STRENGTH
    const offsetY = (event.clientY - rect.top - rect.height / 2) * MAGNET_STRENGTH
    node.style.transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`
  }

  function resetPosition() {
    if (ref.current) ref.current.style.transform = ''
  }

  return <a ref={ref} {...props} onPointerMove={handlePointerMove} onPointerLeave={resetPosition} />
}
