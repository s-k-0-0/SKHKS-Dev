import type { Metadata } from 'next'
import { profile } from '@/lib/portfolio-data'

export const metadata: Metadata = {
  title: 'Privacy Policy - Remember Me',
  description: 'Privacy policy for Remember Me, an offline birthday reminder app.',
}

export default function RememberMePrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#07080b] text-[#f3f4f6]">
      <header className="border-b border-white/10 bg-[#07080b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="/"
            className="text-sm font-semibold text-white transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            &larr; Back to portfolio
          </a>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9ca3af]">Remember Me</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <article className="rounded-[20px] border border-[#2d313d] bg-gradient-to-br from-[#21242e] via-[#14161d] to-[#0c0d12] px-5 py-7 shadow-2xl shadow-black/20 sm:px-8 sm:py-10">
          <span className="mb-3 inline-block rounded-full border border-[#2d313d] bg-[#1f222c] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
            Remember Me &bull; Privacy Policy
          </span>

          <h1 className="mb-2 text-3xl font-bold leading-tight text-white sm:text-[32px]">
            Privacy Policy for Remember Me
          </h1>
          <p className="mb-6 text-sm text-[#9ca3af]">
            <strong className="text-[#d6dae3]">Effective Date:</strong> October 10, 2026
          </p>

          <p>
            Remember Me (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy.
            This Privacy Policy explains how your information is handled when you use the Remember Me mobile
            application (the &ldquo;App&rdquo;).
          </p>

          <PolicySection title="1. Zero Data Collection &amp; Network Usage">
            <ul>
              <li>
                <strong>No Server Collection:</strong> The App does not collect, store, transmit, or share personal
                information, usage analytics, or device identifiers with external servers or third parties.
              </li>
              <li>
                <strong>No Internet Access:</strong> The App does not require or request the
                {' '}<code>android.permission.INTERNET</code> permission. All operations take place entirely offline
                on your device.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="2. Local Data Storage">
            <ul>
              <li>
                All information you enter into the App—including names, birth dates, notes, gift ideas,
                relationship tags, and reminder preferences—is stored only on your device in an encrypted local database.
              </li>
              <li>
                Backup files you export are saved locally on your device, under your control.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="3. Device Permissions">
            <p>
              The App requests specific device permissions only to support its core offline functionality:
            </p>
            <ul>
              <li>
                <strong>Notifications (<code>POST_NOTIFICATIONS</code>):</strong> Required to display local birthday
                reminders on your device.
              </li>
              <li>
                <strong>Exact Alarms (<code>SCHEDULE_EXACT_ALARM</code> / <code>USE_EXACT_ALARM</code>):</strong>
                {' '}Used only to trigger birthday reminder notifications at the scheduled time.
              </li>
              <li>
                <strong>Boot Completion (<code>RECEIVE_BOOT_COMPLETED</code>):</strong> Used to restore scheduled
                local notification alarms after your device restarts.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="4. Third-Party Services">
            <p>
              The App contains no third-party SDKs, advertising networks, analytics trackers, or social media plugins.
              Your data is never sold, shared, or monetized.
            </p>
          </PolicySection>

          <PolicySection title="5. Data Control &amp; Deletion">
            <p>You have complete control over your data:</p>
            <ul>
              <li>You can modify or delete any record in the App at any time.</li>
              <li>Uninstalling the App immediately and permanently deletes all locally stored data.</li>
            </ul>
          </PolicySection>

          <PolicySection title="6. Contact Us">
            <p>If you have questions or concerns about this Privacy Policy, contact us at:</p>
            <p className="mb-0">
              <strong>Email:</strong>{' '}
              <a href={`mailto:${profile.playStoreEmail}`}>{profile.playStoreEmail}</a>
            </p>
          </PolicySection>
        </article>
      </main>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-xs text-[#9ca3af]">
        &copy; {new Date().getFullYear()} {profile.name}
      </footer>

      <style>{`
        article p, article li {
          font-size: 15px;
          line-height: 1.65;
          color: #d6dae3;
        }
        article h2 {
          margin-top: 28px;
          margin-bottom: 10px;
          padding-bottom: 6px;
          border-bottom: 1px solid #2d313d;
          color: #ffffff;
          font-size: 18px;
          font-weight: 700;
        }
        article ul {
          margin: 12px 0 0;
          padding-left: 20px;
        }
        article li {
          margin-bottom: 8px;
        }
        article code {
          border: 1px solid #2d313d;
          border-radius: 6px;
          background: #1e212b;
          padding: 1px 6px;
          font-size: 13px;
          color: #ffffff;
        }
        article a {
          color: #ffffff;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
      `}</style>
    </div>
  )
}

function PolicySection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}
