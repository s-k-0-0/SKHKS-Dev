import { ArrowUpRight, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { profile } from '@/lib/portfolio-data'

const linkClass =
  'group flex items-center justify-between gap-4 rounded-xl border border-sun/30 px-6 py-5 font-medium text-sun transition-all duration-300 hover:-translate-y-0.5 hover:border-sun hover:bg-sun/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun'

const arrowClass = 'size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-[0.3em] text-sun uppercase">Contact</p>
          <h2 id="contact-heading" className="font-display text-4xl leading-tight tracking-tight text-sun sm:text-5xl">
            Let&apos;s build something useful.
          </h2>
          <p className="max-w-md leading-relaxed text-paper/85">
            Have an Android app idea, a cloud backend to design, or a project to collaborate on? Reach out by email or
            connect on LinkedIn.
          </p>
        </div>
        <ul className="flex flex-col gap-4">
          <li>
            <a href={`mailto:${profile.email}`} className={linkClass}>
              <span className="flex flex-col gap-1">
                <span className="text-xs tracking-[0.2em] text-paper/60 uppercase">Freelance and gigs</span>
                <span className="flex items-center gap-3">
                  <Mail aria-hidden="true" className="size-5" />
                  {profile.email}
                </span>
              </span>
              <ArrowUpRight aria-hidden="true" className={arrowClass} />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.playStoreEmail}`} className={linkClass}>
              <span className="flex flex-col gap-1">
                <span className="text-xs tracking-[0.2em] text-paper/60 uppercase">Play Store app support</span>
                <span className="flex items-center gap-3">
                  <Mail aria-hidden="true" className="size-5" />
                  {profile.playStoreEmail}
                </span>
              </span>
              <ArrowUpRight aria-hidden="true" className={arrowClass} />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <span className="flex items-center gap-3">
                <LinkedinIcon className="size-5" />
                LinkedIn
                <span className="sr-only">(opens in a new tab)</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <span className="flex items-center gap-3">
                <GithubIcon className="size-5" />
                GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
