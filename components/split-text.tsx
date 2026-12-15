import { Fragment } from 'react'

const LETTER_DELAY_MS = 45

export function SplitText({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ')
  let letterIndex = 0

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={className}>
        {words.map((word, wordIndex) => (
          <Fragment key={`${word}-${wordIndex}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((letter) => {
                const delay = letterIndex * LETTER_DELAY_MS
                letterIndex += 1
                return (
                  <span
                    key={delay}
                    className="inline-block animate-rise-in opacity-0"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {letter}
                  </span>
                )
              })}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </>
  )
}
