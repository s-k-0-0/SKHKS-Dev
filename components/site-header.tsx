import Image from 'next/image'

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-sun/15 bg-ink/95 text-sun backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-sun">
          <Image src="/images/developer-icon.png" alt="SKHKS logo" width={36} height={36} className="rounded-md" priority />
          <span className="hidden font-display text-lg tracking-tight sm:inline">SKHKS</span>
        </a>
        <ul className="flex items-center gap-1 text-sm font-medium sm:gap-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-2 py-1.5 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-sun"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
