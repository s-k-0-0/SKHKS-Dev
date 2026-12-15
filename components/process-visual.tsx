import Image from 'next/image'
import type { CSSProperties } from 'react'
import { PlayStoreIcon } from '@/components/brand-icons'
import { cn } from '@/lib/utils'

const codeLines = [
  'class ReminderViewModel(',
  '  private val repo: BirthdayRepo',
  ') : ViewModel() {',
  '  val upcoming = repo.observe()',
  '    .stateIn(viewModelScope, Lazily, [])',
  '}',
]

const notes = [
  { text: 'Never miss a birthday', rotate: -6, x: '8%', y: '14%', tone: 'bg-sun text-ink' },
  { text: 'Works fully offline', rotate: 5, x: '46%', y: '30%', tone: 'bg-paper text-ink' },
  { text: 'Light on battery', rotate: -3, x: '14%', y: '56%', tone: 'bg-paper text-ink' },
]

const spring = 'ease-[cubic-bezier(0.34,1.56,0.64,1)]'

function ProblemBoard({ active }: { active: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-ink bg-ink bg-[radial-gradient(rgb(248_205_74/0.16)_1px,transparent_1px)] bg-[size:18px_18px]">
      <p className="absolute top-5 left-5 text-[0.65rem] font-semibold tracking-[0.3em] text-sun/60 uppercase">
        Problem board
      </p>
      {notes.map((note, index) => (
        <p
          key={note.text}
          className={cn(
            'absolute w-[46%] rounded-md px-4 py-5 font-display text-base leading-tight shadow-[6px_6px_0_0] shadow-ink/60 transition-[transform,opacity] duration-700 sm:text-xl',
            spring,
            note.tone,
          )}
          style={{
            left: note.x,
            top: note.y,
            transitionDelay: active ? `${index * 140}ms` : '0ms',
            transform: active
              ? `rotate(${note.rotate}deg) translateY(0) scale(1)`
              : `rotate(${note.rotate * 4}deg) translateY(-140%) scale(0.8)`,
            opacity: active ? 1 : 0,
          }}
        >
          {note.text}
        </p>
      ))}
      <svg
        viewBox="0 0 200 80"
        className="pointer-events-none absolute top-[8%] left-[2%] w-[58%] text-sun"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 46C14 22 64 8 112 10s82 14 78 34-62 32-110 30S20 64 22 40"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
          className="transition-[stroke-dashoffset] duration-1000 ease-out"
          style={{ strokeDasharray: 1, strokeDashoffset: active ? 0 : 1, transitionDelay: active ? '650ms' : '0ms' }}
        />
      </svg>
      <p
        className="absolute right-5 bottom-5 rounded-full bg-sun px-4 py-1.5 text-xs font-semibold text-ink transition-[transform,opacity] duration-500"
        style={{ transform: active ? 'scale(1)' : 'scale(0.6)', opacity: active ? 1 : 0, transitionDelay: active ? '900ms' : '0ms' }}
      >
        {'Must never fail →'}
      </p>
    </div>
  )
}

function CodeEditor({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full min-w-0 flex-col gap-4 rounded-2xl border-2 border-ink bg-ink p-5 text-sun sm:p-6">
      <div aria-hidden="true" className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-sun/70" />
        <span className="size-2.5 rounded-full bg-sun/40" />
        <span className="size-2.5 rounded-full bg-sun/20" />
      </div>
      <p className="text-xs tracking-[0.25em] text-sun/60 uppercase">ReminderViewModel.kt</p>
      <pre className="flex min-w-0 flex-col overflow-x-auto font-mono text-xs leading-relaxed text-paper sm:text-sm">
        {codeLines.map((line, index) => (
          <code
            key={line}
            className="block whitespace-pre transition-[clip-path] duration-500 ease-out"
            style={
              {
                clipPath: active ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                transitionDelay: active ? `${200 + index * 220}ms` : '0ms',
              } as CSSProperties
            }
          >
            <span className="mr-4 inline-block w-4 text-right text-sun/30 select-none">{index + 1}</span>
            {line}
          </code>
        ))}
      </pre>
      <div className="mt-auto flex flex-wrap gap-2">
        {['MVVM', 'Coroutines', 'StateFlow', 'Room'].map((tag, index) => (
          <span
            key={tag}
            className={cn('rounded-full border border-sun/40 px-3 py-1 text-xs transition-[transform,opacity] duration-500', spring)}
            style={{
              transform: active ? 'translateY(0)' : 'translateY(12px)',
              opacity: active ? 1 : 0,
              transitionDelay: active ? `${1500 + index * 90}ms` : '0ms',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

function PlayLaunch({ active }: { active: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center gap-5 overflow-hidden rounded-2xl border-2 border-ink bg-paper p-6">
      <div
        className="overflow-hidden rounded-xl shadow-lg shadow-ink/15 transition-[clip-path,transform] duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
        style={{
          clipPath: active ? 'inset(0% 0% 0% 0% round 0.75rem)' : 'inset(50% 50% 50% 50% round 0.75rem)',
          transform: active ? 'rotate(0deg)' : 'rotate(-8deg)',
        }}
      >
        <Image
          src="/images/remember-me-feature.png"
          alt="Remember Me feature graphic on Google Play"
          width={1024}
          height={500}
          sizes="(min-width: 1024px) 30rem, 90vw"
          className="h-auto w-full transition-transform duration-[1400ms] ease-out"
          style={{ transform: active ? 'scale(1)' : 'scale(1.3)' }}
        />
      </div>
      <p
        className={cn(
          'inline-flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-sun transition-[transform,opacity] duration-700',
          spring,
        )}
        style={{
          transform: active ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.7)',
          opacity: active ? 1 : 0,
          transitionDelay: active ? '600ms' : '0ms',
        }}
      >
        <PlayStoreIcon className="size-4" />
        Live on Google Play
      </p>
    </div>
  )
}

export function ProcessVisual({ index, active }: { index: number; active: boolean }) {
  if (index === 0) return <ProblemBoard active={active} />
  if (index === 1) return <CodeEditor active={active} />
  return <PlayLaunch active={active} />
}
