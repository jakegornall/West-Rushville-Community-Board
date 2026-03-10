import { Shield } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - West Rushville Community Board",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary-light">
          <Shield className="h-5 w-5 text-primary-dark" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Privacy Policy</h1>
          <p className="text-sm text-muted">Effective Date: March 10, 2026</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-foreground">
        <section>
          <h2 className="text-lg font-semibold mb-3">1. Who We Are</h2>
          <p>
            The West Rushville Community Board (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is an
            independently operated community website. We are <strong>not
            affiliated with, endorsed by, or connected to</strong> the Village of
            West Rushville, Rushcreek Township, Fairfield County, the State of
            Ohio, or any government entity. This Privacy Policy explains how we
            collect, use, and protect information when you use our website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            2. Information We Collect
          </h2>
          <p className="mb-3">
            We are committed to collecting as little personal information as
            possible. Here is what we collect:
          </p>

          <h3 className="font-semibold mt-4 mb-2">
            a. Registration Information
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Display Name</strong> (optional): You may provide a display
              name or remain anonymous. If no name is provided, you appear as
              &quot;Anonymous Resident.&quot;
            </li>
            <li>
              <strong>Address Hash</strong> (pseudonymized): When you register,
              you enter your home address. We immediately convert your address
              into a one-way cryptographic hash using bcrypt with a unique salt.
              We store <strong>only the hash</strong>, not your actual address.
              This hash is used solely to prevent duplicate registrations from the
              same address. <strong>Important</strong>: While we do not store your
              address in plain text, the hash is considered a pseudonymized
              persistent identifier under applicable privacy law. It is not
              anonymous data. The hashing process is designed to be
              computationally irreversible, meaning your original address cannot
              be practically recovered from the hash.
            </li>
          </ul>

          <h3 className="font-semibold mt-4 mb-2">b. Automatically Collected Information</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Session Cookies</strong>: We use a single, essential session
              cookie (&quot;wrcc_session&quot;) to maintain your login state. This cookie
              is HTTP-only, uses the SameSite attribute, and is encrypted. It does
              not track you across other websites.
            </li>
            <li>
              <strong>Server Logs</strong>: Our hosting provider (Vercel) may
              automatically collect standard server log information such as IP
              addresses, browser type, and access times. This data is retained by
              Vercel per their privacy policy.
            </li>
          </ul>

          <h3 className="font-semibold mt-4 mb-2">c. User-Generated Content</h3>
          <p>
            Any issues you submit or votes you cast are stored in our database
            and associated with your user account. Your display name (or
            &quot;Anonymous Resident&quot;) is shown publicly alongside your submitted
            issues. Your address is <strong>never</strong> displayed.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            3. How We Use Your Information
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Address hash</strong>: Used solely to verify that each
              household registers only once, preventing duplicate accounts.
            </li>
            <li>
              <strong>Display name</strong>: Shown alongside your community
              contributions (issues you submit).
            </li>
            <li>
              <strong>Session cookie</strong>: Used to maintain your login session
              so you can vote and submit issues.
            </li>
            <li>
              <strong>Votes</strong>: Used to rank community issues by priority.
              Your individual votes are not publicly displayed.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            4. Information Sharing and Third Parties
          </h2>
          <p className="mb-3">
            We do <strong>not</strong> sell, rent, or trade your personal
            information. We share data only in these limited circumstances:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Hosting Provider</strong>: Our website is hosted on Vercel.
              Our database is hosted by Neon (PostgreSQL). These providers process
              data on our behalf per their respective privacy policies.
            </li>
            <li>
              <strong>Legal Requirements</strong>: We may disclose information if
              required by law, court order, or government regulation.
            </li>
          </ul>
          <p className="mt-3">
            We do <strong>not</strong> use third-party analytics, advertising, or
            social media tracking services. No third parties collect personally
            identifiable information about your online activities through our
            website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">5. Cookies</h2>
          <p>
            We use a single essential session cookie for login functionality. We
            do not use tracking cookies, advertising cookies, or any non-essential
            cookies. Because our cookie is strictly necessary for the site to
            function, no cookie consent banner is required under US law.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            6. Do Not Track Disclosure
          </h2>
          <p>
            Our website does not track users across third-party websites and does
            not respond to Do Not Track (DNT) browser signals, because we do not
            engage in any cross-site tracking. Your use of our site is not tracked
            beyond the essential session cookie described above.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">7. Data Security</h2>
          <p>
            We implement reasonable security measures to protect your information,
            including encrypted session cookies, bcrypt hashing with unique salts
            for address data, HTTPS encryption for all data in transit, and a
            secure PostgreSQL database. However, no method of internet
            transmission or electronic storage is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            8. Your Rights and Data Access
          </h2>
          <p className="mb-3">You have the right to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Access</strong>: Request information about what data we hold
              associated with your account.
            </li>
            <li>
              <strong>Deletion</strong>: Request deletion of your account and
              associated data. Because we store only a hash of your address (not
              the address itself), deletion of your account permanently removes
              your data from our system.
            </li>
            <li>
              <strong>Correction</strong>: Request correction of your display name
              or other account information.
            </li>
          </ul>
          <p className="mt-3">
            To exercise these rights, please contact us through the methods
            described in the Contact section below.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            9. Children&apos;s Privacy
          </h2>
          <p>
            This website is not directed at children under the age of 13. We do
            not knowingly collect personal information from children under 13. If
            you are under 13, please do not use this site or provide any
            information. If we become aware that we have collected personal
            information from a child under 13, we will take steps to delete that
            information promptly. If you believe a child under 13 has provided us
            with personal information, please contact us immediately.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            10. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be
            posted on this page with an updated effective date. We encourage you
            to review this page periodically. Continued use of the website after
            changes are posted constitutes acceptance of the revised policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            11. Contact Information
          </h2>
          <p>
            If you have questions about this Privacy Policy or wish to exercise
            your data rights, please reach out to us through the community board
            or contact the site administrators.
          </p>
        </section>

        <div className="pt-4 border-t border-border text-xs text-muted">
          <p>
            This Privacy Policy is designed to comply with the California Online
            Privacy Protection Act (CalOPPA), the Children&apos;s Online Privacy
            Protection Act (COPPA), and applicable state privacy laws. It was
            last reviewed on March 10, 2026.
          </p>
        </div>
      </div>
    </div>
  );
}
