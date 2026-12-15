'use client'

import { FlaskConical } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { AndroidPhone } from '@/components/android-phone'

const dialogueLines = [
  'Science is not a textbook. It is a question you are brave enough to test.',
  'Hypothesis. Experiment. Result. Then do it again until the answer holds.',
  'Give me a clear problem and a working lab. Everything else is iteration.',
]

const TYPING_INTERVAL_MS = 35
const PAUSE_AFTER_LINE_MS = 2500

export function SenkuDialogue() {
  const [lineIndex, setLineIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [mediaFailed, setMediaFailed] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)

  const currentLine = dialogueLines[lineIndex]

  useEffect(() => {
    const image = imageRef.current
    if (image?.complete && image.naturalWidth === 0) setMediaFailed(true)
  }, [])

  useEffect(() => {
    setTypedText('')
    let charCount = 0
    const typing = setInterval(() => {
      charCount += 1
      setTypedText(currentLine.slice(0, charCount))
      if (charCount >= currentLine.length) clearInterval(typing)
    }, TYPING_INTERVAL_MS)
    const nextLine = setTimeout(
      () => setLineIndex((index) => (index + 1) % dialogueLines.length),
      currentLine.length * TYPING_INTERVAL_MS + PAUSE_AFTER_LINE_MS,
    )

    return () => {
      clearInterval(typing)
      clearTimeout(nextLine)
    }
  }, [currentLine])

  return (
    <figure className="mx-auto w-full">
      <AndroidPhone>
        <div className="flex h-full flex-col">
          <div className="relative min-h-0 flex-1 bg-[#1a0f24] bg-[radial-gradient(circle,rgba(248,206,73,0.22)_1px,transparent_1px)] bg-[length:14px_14px]">
            {mediaFailed ? (
              <div className="flex h-full w-full items-center justify-center text-sun/70">
                <FlaskConical aria-hidden="true" className="size-16" />
              </div>
            ) : (
              <img
                ref={imageRef}
                src="/images/senku-science.gif"
                alt="Ishigami Senku from Dr. Stone, mid-experiment"
                onError={() => setMediaFailed(true)}
                className="h-full w-full object-cover object-top grayscale contrast-125 transition duration-500 hover:grayscale-0"
              />
            )}
            {!mediaFailed && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-sun shadow-[0_0_14px_3px_rgb(248_206_73/0.6)] animate-scan-sweep"
              />
            )}
          </div>
          <div className="p-3">
            <div className="flex gap-3 rounded-2xl bg-paper p-3 text-ink shadow-lg shadow-black/30">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-sun text-ink"
              >
                <FlaskConical className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-ink/70 uppercase">Senku · now</p>
                <p aria-hidden="true" className="mt-1 min-h-[3.25rem] text-xs leading-snug font-medium">
                  {typedText}
                  <span className="ml-0.5 inline-block h-3 w-0.5 translate-y-0.5 animate-pulse bg-ink" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </AndroidPhone>
      <figcaption className="sr-only">Ishigami Senku says: {currentLine}</figcaption>
    </figure>
  )
}
