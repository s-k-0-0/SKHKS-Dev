import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function AndroidPhone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative mx-auto w-full max-w-[17rem] animate-float-slow', className)}>
      <div aria-hidden="true" className="absolute inset-x-6 top-12 -bottom-4 -z-10 rounded-full bg-sun/25 blur-3xl" />
      <div className="relative rounded-[2.5rem] bg-[#0b0712] p-2.5 shadow-2xl shadow-black/60 ring-1 ring-sun/30">
        <span aria-hidden="true" className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-sun/40" />
        <span aria-hidden="true" className="absolute -left-[3px] top-40 h-14 w-[3px] rounded-l bg-sun/40" />
        <span aria-hidden="true" className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-r bg-sun/40" />
        <div className="relative aspect-[9/18.5] overflow-hidden rounded-[2rem] bg-ink">
          <span
            aria-hidden="true"
            className="absolute top-3 left-1/2 z-20 size-3 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
          />
          {children}
        </div>
      </div>
    </div>
  )
}
