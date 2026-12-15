import { MaskText } from '@/components/mask-text'
import { ProcessSteps } from '@/components/process-steps'

export function ProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="bg-sun text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 lg:py-28">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase">How I work</p>
          <h2
            id="process-heading"
            className="font-display text-5xl leading-none tracking-tight text-balance sm:text-7xl lg:text-8xl"
          >
            <MaskText text="From idea to Play Store." />
          </h2>
        </div>
        <ProcessSteps />
      </div>
    </section>
  )
}
