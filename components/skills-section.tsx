import { skillGroups } from '@/lib/portfolio-data'

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-[0.3em] text-sun uppercase">Toolkit</p>
          <h2 id="skills-heading" className="font-display text-4xl tracking-tight text-sun sm:text-5xl">
            Skills and stack.
          </h2>
        </div>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-4 border-t border-sun/25 pt-6">
              <dt className="text-sm font-semibold tracking-wide text-sun">{group.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item, index) => (
                    <li
                      key={item}
                      className="reveal-child rounded-lg border border-paper/20 px-3 py-1.5 text-sm text-paper transition-colors hover:border-sun hover:bg-sun hover:text-ink"
                      style={{ '--i': index } as React.CSSProperties}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
