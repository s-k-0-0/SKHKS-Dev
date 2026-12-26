import type { Metadata } from 'next'
import { profile } from '@/lib/portfolio-data'

export const metadata: Metadata = {
  title: 'Privacy Policy - Across The Internet',
  description: 'Privacy policy for Across The Internet, an offline-first personal bookmark manager.',
}

export default function AcrossTheInternetPrivacyPolicyPage() {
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
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9ca3af]">Across The Internet</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <article className="rounded-[20px] border border-[#2d313d] bg-gradient-to-br from-[#21242e] via-[#14161d] to-[#0c0d12] px-5 py-7 shadow-2xl shadow-black/20 sm:px-8 sm:py-10">
          <span className="mb-3 inline-block rounded-full border border-[#2d313d] bg-[#1f222c] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
            Across The Internet &bull; Privacy Policy
          </span>

          <h1 className="mb-2 text-3xl font-bold leading-tight text-white sm:text-[32px]">
            Privacy Policy for Across The Internet
          </h1>
          <p className="mb-6 text-sm text-[#9ca3af]">
            <strong className="text-[#d6dae3]">Developer:</strong> SKHKS (Independent Developer)
            <br />
            <strong className="text-[#d6dae3]">Application:</strong> Across The Internet (<code className="rounded-md border border-[#2d313d] bg-[#1e212b] px-1.5 py-0.5 text-xs text-white">com.kax.across</code>)
            <br />
            <strong className="text-[#d6dae3]">Effective Date:</strong> December 16, 2026
          </p>

          <div className="my-[18px] rounded-[14px] border border-[#2d313d] bg-[#101218] px-4 py-4 text-[#d6dae3]">
            <strong className="text-white">Quick Summary:</strong> Across The Internet is an offline-first personal
            bookmark manager. SKHKS does not operate user-data servers, does not require an account, does not display
            ads, and does not collect, sell, or share your personal information. Your saved links stay on your device.
          </div>

          <PolicySection title="1. Information We Collect and Store">
            <p>
              Across The Internet is designed to operate locally on your Android device without user registration or
              developer-hosted cloud databases.
            </p>
            <ul>
              <li>
                <strong>Saved Links &amp; Bookmark Data (Stored Locally):</strong> URLs you share or enter into the app,
                extracted page titles, descriptions, website names, preview image URLs, auto-generated tags,
                favorite flags, and custom category names are stored locally on your device in an on-device
                SQLite/Room database and local app preferences. SKHKS has no access to this data.
              </li>
              <li>
                <strong>No Analytics, Ad Trackers, or Crash SDKs:</strong> Across The Internet does not include third-party
                advertising SDKs, behavioral analytics trackers, or remote crash-reporting SDKs.
              </li>
              <li>
                <strong>No Personal Account Data:</strong> Across The Internet does not ask for your name, email address,
                phone number, contacts, precise location, camera, or microphone.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="2. Network Requests &amp; Permissions">
            <p>
              Across The Internet requests only standard network permissions (<code>INTERNET</code> and
              {' '}<code>ACCESS_NETWORK_STATE</code>) for user-initiated purposes:
            </p>
            <ul>
              <li>
                <strong>Fetching Webpage Metadata &amp; Thumbnails:</strong> When you save a URL (via the Android
                Share menu or manual entry) or tap Sync, your device connects directly to the website URL you
                provided to read publicly available HTML/OpenGraph metadata (page title, description, site name,
                and preview image) and load preview images. Those websites may receive your IP address and
                standard HTTP request headers (such as a standard browser User-Agent) directly from your device
                under their own privacy policies.
              </li>
              <li>
                <strong>Opening External Links:</strong> Tapping Open on a saved item launches the link in your
                device&apos;s external web browser.
              </li>
              <li>
                <strong>Google Play Billing Verification:</strong> Checking purchase status or completing the
                optional Full User upgrade communicates directly with Google Play Services.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="3. In-App Purchases (Google Play Billing)">
            <p>
              Across The Internet offers an optional one-time upgrade (<strong>Full User</strong>, Product ID:{' '}
              <code>full_user</code>) processed exclusively through <strong>Google Play Billing</strong>.
            </p>
            <ul>
              <li>
                Payment details (credit/debit cards, UPI, billing address, or Google Account info) are handled
                entirely by Google Play and are never seen, collected, or stored by SKHKS. For details on how
                Google processes payment information, please review the{' '}
                <a href="https://policies.google.com/privacy" rel="noopener noreferrer">
                  Google Privacy Policy
                </a>
                .
              </li>
              <li>
                To support offline verification of your Full User unlock, Across The Internet caches your Play
                purchase verification receipt (<code>productId</code>, <code>orderId</code>, <code>purchaseToken</code>,
                and <code>purchaseTime</code>) locally on your device, encrypted with hardware-backed{' '}
                <strong>Android Keystore (AES-256-GCM)</strong>.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="4. Device Backups &amp; Data Security">
            <ul>
              <li>
                <strong>Android Backup Controls:</strong> If Android device backup is enabled in your system settings,
                your saved bookmarks database may be backed up by Android to your personal Google Drive backup.
                Local preferences and encrypted purchase entitlement files are explicitly excluded from cloud
                backups and device-to-device transfers.
              </li>
              <li>
                <strong>Encryption &amp; Local Isolation:</strong> All app data resides in Android&apos;s private
                application sandbox. Cached purchase receipts are encrypted using Android Keystore AES-GCM.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="5. Data Retention &amp; Deletion">
            <p>
              Because SKHKS does not store your bookmarks or personal data on external servers, you have complete
              control over retention and deletion directly on your device:
            </p>
            <ul>
              <li>Delete any individual bookmark inside the app using the delete button on a card.</li>
              <li>Delete all saved bookmarks at once using the Clear All option inside the app.</li>
              <li>Permanently remove all app data by clearing storage in Android Settings or uninstalling Across The Internet.</li>
            </ul>
          </PolicySection>

          <PolicySection title="6. Children&apos;s Privacy">
            <p>
              Across The Internet does not knowingly collect any personal information from children under the age of 13
              (or the applicable minimum age in your jurisdiction). If you believe a child has contacted us and
              shared personal information via email, please reach out so we can delete that correspondence.
            </p>
          </PolicySection>

          <PolicySection title="7. Changes to This Privacy Policy">
            <p>
              SKHKS may update this Privacy Policy from time to time if app features change (for example, if new
              optional services are introduced). Updates will be posted on this page with a revised effective date.
            </p>
          </PolicySection>

          <PolicySection title="8. Contact">
            <p>If you have any questions or privacy inquiries regarding Across The Internet, please contact the developer:</p>
            <p className="mb-0">
              <strong>Developer:</strong> SKHKS (Indie Developer)
              <br />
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
