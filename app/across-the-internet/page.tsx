import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { profile } from '@/lib/portfolio-data'

export const metadata: Metadata = {
  title: 'Across the Internet | SKHKS',
  description:
    'Save links from any app in one tap, keep them automatically sorted, and find them with offline full-text search.',
}

export default function AcrossTheInternetPage() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <header className="border-b border-sun/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/#projects"
            className="text-sm font-semibold text-paper transition-colors hover:text-sun focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun"
          >
            &larr; Back to portfolio
          </Link>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-sun">Android app</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <section aria-labelledby="app-title" className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-sun uppercase">Across the Internet</p>
            <h1 id="app-title" className="font-display text-4xl tracking-tight sm:text-6xl">
              Save from any app in one tap.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
              Keep useful links without the clutter. Across the Internet automatically sorts what you save and
              helps you find it later with offline full-text search.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              <li className="rounded-xl border border-paper/10 bg-white/5 p-5">
                <h2 className="font-semibold text-paper">Automatically sorted</h2>
                <p className="mt-1 text-sm text-paper/70">Find your links with offline full-text search.</p>
              </li>
              <li className="rounded-xl border border-paper/10 bg-white/5 p-5">
                <h2 className="font-semibold text-paper">No ads. No account.</h2>
                <p className="mt-1 text-sm text-paper/70">Try it free. Pay $1.99 once for unlimited use.</p>
              </li>
            </ul>
          </div>
          <Image
            src="/images/across-the-internet-icon.png"
            alt="Across the Internet app icon"
            width={512}
            height={512}
            priority
            className="mx-auto w-48 rounded-[28px] sm:w-64"
          />
        </section>

        <section aria-label="App feature graphic" className="mt-12 sm:mt-16">
          <Image
            src="/images/across-the-internet-feature.png"
            alt="Across the Internet saves links from any app, sorts them automatically, and supports offline search."
            width={1024}
            height={500}
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="h-auto w-full rounded-2xl border border-paper/10"
          />
        </section>

        <section className="mt-12 flex flex-col gap-5 border-t border-sun/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Privacy</h2>
            <p className="mt-1 text-sm text-paper/70">Read how Across the Internet handles your data.</p>
          </div>
          <Link
            href="/privacy-policy"
            className="inline-flex w-fit rounded-lg border border-paper/20 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-sun hover:text-sun focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
          >
            Privacy Policy
          </Link>
        </section>
      </main>

      <footer className="border-t border-sun/15 px-6 py-6 text-center text-xs text-paper/60">
        &copy; {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  )
}
