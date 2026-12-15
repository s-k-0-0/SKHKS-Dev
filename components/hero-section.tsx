import { ArrowUpRight, Mail } from 'lucide-react'
import Image from 'next/image'
import { GithubIcon, LinkedinIcon, PlayStoreIcon } from '@/components/brand-icons'
import { MagneticLink } from '@/components/magnetic-link'
import { SenkuDialogue } from '@/components/senku-dialogue'
import { Spotlight } from '@/components/spotlight'
import { SplitText } from '@/components/split-text'
import { TiltCard } from '@/components/tilt-card'
import { profile } from '@/lib/portfolio-data'

const primaryCta =
  'inline-flex items-center gap-2 rounded-lg bg-sun px-5 py-3 text-sm font-semibold text-ink transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun'
const secondaryCta =
  'group relative isolate inline-flex items-center gap-2 overflow-hidden rounded-lg border border-sun/40 px-5 py-3 text-sm font-semibold text-sun transition-[transform,color,background-color,border-color] duration-200 ease-out hover:border-sun hover:bg-sun/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun'

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden bg-ink text-sun">
      <Spotlight>
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div className="flex flex-col gap-8">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-sun" />
              Independent development
            </p>
            <div className="flex flex-col gap-4">
              <h1 id="hero-heading" className="font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-7xl">
                <SplitText text={profile.name} />
              </h1>
              <p className="text-lg font-medium text-paper sm:text-xl">{profile.role}</p>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-sun/85 sm:text-lg">{profile.summary}</p>
            <div className="flex flex-wrap gap-3">
              <MagneticLink href="#projects" className={primaryCta}>
                See my work
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </MagneticLink>
              <MagneticLink href={profile.playStore} target="_blank" rel="noopener noreferrer" className={secondaryCta}>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-1/3 bg-sun/25 group-hover:animate-shine"
                />
                <PlayStoreIcon className="size-4" />
                Get Remember Me
                <span className="sr-only">(opens Google Play in a new tab)</span>
              </MagneticLink>
            </div>
            <ul className="flex flex-wrap items-center gap-4 text-sm text-sun/85">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-md underline-offset-4 hover:text-sun hover:underline focus-visible:outline-2 focus-visible:outline-sun"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md underline-offset-4 hover:text-sun hover:underline focus-visible:outline-2 focus-visible:outline-sun"
                >
                  <GithubIcon className="size-4" />
                  GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md underline-offset-4 hover:text-sun hover:underline focus-visible:outline-2 focus-visible:outline-sun"
                >
                  <LinkedinIcon className="size-4" />
                  LinkedIn
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
          <TiltCard className="w-full animate-phone-enter">
            <SenkuDialogue />
          </TiltCard>
        </div>
      </Spotlight>
      <Image
        src="/images/developer-icon.png"
        alt=""
        width={512}
        height={512}
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -bottom-24 size-[22rem] rounded-[3rem] opacity-15 animate-float-slow sm:size-[30rem]"
      />
    </section>
  )
}
