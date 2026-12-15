import { certifications, education } from '@/lib/portfolio-data'

export function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-heading" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 flex flex-col gap-3">
        <p className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase">Background</p>
        <h2 id="education-heading" className="font-display text-4xl tracking-tight sm:text-5xl">
          Education and certifications.
        </h2>
      </div>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h3 className="text-sm font-semibold tracking-wide text-ink/70 uppercase">Education</h3>
          <ol className="flex flex-col gap-6">
            {education.map((item) => (
              <li key={item.degree} className="flex flex-col gap-1 border-l-4 border-sun pl-5">
                <p className="font-semibold">{item.degree}</p>
                <p className="text-sm text-ink/85">{item.school}</p>
                <p className="text-sm text-ink/65">
                  {item.period}
                  {'detail' in item ? ` · ${item.detail}` : null}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-6">
          <h3 className="text-sm font-semibold tracking-wide text-ink/70 uppercase">Certifications</h3>
          <ul className="flex flex-col gap-6">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex flex-col gap-1 border-l-4 border-ink pl-5">
                <p className="font-semibold">{cert.name}</p>
                <p className="text-sm text-ink/85">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
