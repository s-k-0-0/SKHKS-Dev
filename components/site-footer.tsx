import { profile } from '@/lib/portfolio-data'

export function SiteFooter() {
  return (
    <footer className="border-t border-sun/15 bg-ink text-sun/80">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-6 text-sm sm:flex-row sm:items-center">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Simplify. Trust. Repeat.
        </p>
        <div className="flex items-center gap-4">
          <a href="/privacy-policy" className="transition-colors hover:text-paper">
            Privacy
          </a>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  )
}
