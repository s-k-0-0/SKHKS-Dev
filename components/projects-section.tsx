import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { CursorLabel } from '@/components/cursor-label'
import { MaskText } from '@/components/mask-text'
import { ProjectCarousel } from '@/components/project-carousel'
import { TiltCard } from '@/components/tilt-card'
import { type Project, projects } from '@/lib/portfolio-data'

export function ProjectsSection() {
  const featured = projects.find((project) => project.featured)
  const others = projects.filter((project) => !project.featured)

  return (
    <section id="projects" aria-labelledby="projects-heading" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 flex flex-col gap-3">
        <p className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase">Selected work</p>
        <h2 id="projects-heading" className="font-display text-4xl tracking-tight sm:text-5xl">
          <MaskText text="Apps I have built." />
        </h2>
      </div>
      <CursorLabel>
        <div className="flex flex-col gap-6">
          {featured && (
            <TiltCard className="w-full">
              <FeaturedProject project={featured} />
            </TiltCard>
          )}
          <ProjectCarousel labels={others.map((project) => project.name)}>
            {others.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </ProjectCarousel>
        </div>
      </CursorLabel>
    </section>
  )
}

function FeaturedProject({ project }: { project: Project }) {
  const playLink = project.links[0]
  const image = project.image

  return (
    <article
      data-cursor-label
      className="grid overflow-hidden rounded-2xl border border-ink/15 bg-white md:grid-cols-[1fr_1.1fr]"
    >
      <div className="flex flex-col justify-center gap-5 p-8 sm:p-10">
        <p className="text-xs font-semibold tracking-[0.25em] text-ink/60 uppercase">{project.kind}</p>
        <h3 className="font-display text-3xl tracking-tight sm:text-4xl">{project.name}</h3>
        <p className="leading-relaxed text-ink/85">{project.description}</p>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-ink/80">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full bg-ink/8 px-3 py-1 text-xs font-medium text-ink">
              {tech}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <a
            href={playLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-sun transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {playLink.label}
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href="/privacy-policy/remember-me"
            className="inline-flex w-fit items-center rounded-lg border border-ink/20 bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Privacy Policy
          </a>
        </div>
      </div>
      {image && (
        <div className="flex items-center justify-center border-t border-ink/10 bg-paper p-6 md:border-t-0 md:border-l">
          <Image
            src={image.src}
            alt="Remember Me feature graphic: Their big day. Your little nudge. A calendar with a heart and a birthday reminder card"
            width={image.width}
            height={image.height}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-xl shadow-lg shadow-ink/15"
          />
        </div>
      )}
    </article>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-ink/15 bg-white p-7 shadow-xl shadow-ink/10">
      <p className="text-xs font-semibold tracking-[0.25em] text-ink/60 uppercase">{project.kind}</p>
      <h3 className="font-display text-2xl tracking-tight">{project.name}</h3>
      <p className="flex-1 text-sm leading-relaxed text-ink/85">{project.description}</p>
      <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
        {project.stack.map((tech) => (
          <li key={tech} className="rounded-full bg-ink/8 px-2.5 py-1 text-xs font-medium text-ink">
            {tech}
          </li>
        ))}
      </ul>
      {project.pageHref && (
        <a
          href={project.pageHref}
          className="inline-flex w-fit items-center gap-1.5 rounded-md text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Learn more
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      )}
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 rounded-md text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {link.label}
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ))}
    </article>
  )
}
