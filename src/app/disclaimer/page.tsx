import { AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Disclaimer - West Rushville Community Board",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-100">
          <AlertTriangle className="h-5 w-5 text-amber-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Disclaimer</h1>
          <p className="text-sm text-muted">Effective Date: March 10, 2026</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-foreground">
        {/* Prominent government non-affiliation disclaimer */}
        <section className="bg-amber-50 border border-amber-200 rounded-lg p-5">
          <h2 className="text-lg font-bold text-amber-900 mb-3">
            Government Non-Affiliation Notice
          </h2>
          <p className="text-amber-800 leading-relaxed">
            The West Rushville Community Board is an <strong>independently
            operated website</strong> created and maintained by community members.
            This website is <strong>not affiliated with, endorsed by, sponsored
            by, or connected to</strong> the Village of West Rushville, Rushcreek
            Township, Fairfield County, the State of Ohio, or any other local,
            state, or federal government entity, official, or agency.
          </p>
          <p className="text-amber-800 leading-relaxed mt-3">
            No information, content, issues, votes, or opinions expressed on this
            website represent <strong>official government positions, policies,
            decisions, or announcements</strong>. For official government
            information, residents should contact the appropriate government
            offices directly.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            1. No Official Authority
          </h2>
          <p>
            This website serves as an informal community forum only. Issues
            submitted and votes cast on this platform carry no official weight,
            legal authority, or binding effect on any government body, elected
            official, or public institution. The community board is a tool for
            residents to communicate with one another about shared concerns, and
            nothing more.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            2. User-Generated Content
          </h2>
          <p className="mb-3">
            This website contains content submitted by community members. With
            respect to user-generated content:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Posts, issues, and votes reflect the <strong>opinions of individual
              community members</strong> and do not represent the views of the
              website operators, any government body, or the community as a whole.
            </li>
            <li>
              We <strong>do not verify the accuracy</strong> of user-submitted
              information. Users are responsible for the content they contribute.
            </li>
            <li>
              We reserve the right to <strong>moderate content</strong> in good
              faith, including removing posts that are abusive, defamatory,
              threatening, or otherwise inappropriate.
            </li>
            <li>
              Under Section 230 of the Communications Decency Act (47 U.S.C.
              &sect; 230), this website is not the publisher or speaker of
              user-generated content and is not liable for content posted by
              users.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            3. No Professional Advice
          </h2>
          <p>
            Nothing on this website constitutes legal, financial, medical,
            professional, or official government advice. Content is provided for
            informational and community discussion purposes only. You should not
            rely on information found on this website as a substitute for
            professional counsel. Always consult qualified professionals and
            official government sources for matters requiring expert or official
            guidance.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            4. Ordinance Information
          </h2>
          <p>
            Any ordinance text displayed on this website is provided{" "}
            <strong>for informational convenience only</strong> and may not
            reflect the most current, complete, or official version of local
            ordinances. The official text of all local ordinances is maintained
            by the appropriate government authorities.{" "}
            <strong>
              Always refer to official government sources for the authoritative
              text of any ordinance.
            </strong>{" "}
            We make no guarantees about the accuracy, completeness, or currency
            of ordinance information displayed on this website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            5. Limitation of Liability
          </h2>
          <p>
            All information and content on this website is provided &quot;as is&quot;
            and &quot;as available&quot; without warranties of any kind, either
            express or implied, including but not limited to implied warranties of
            merchantability, fitness for a particular purpose, and
            non-infringement. The website operators shall not be liable for any
            direct, indirect, incidental, special, consequential, or punitive
            damages arising out of or related to your use of or inability to use
            this website, including but not limited to damages resulting from
            errors, omissions, interruptions, or delays.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">6. Indemnification</h2>
          <p>
            By using this website, you agree to indemnify and hold harmless the
            website operators, contributors, and administrators from any claims,
            damages, losses, liabilities, costs, or expenses (including
            reasonable attorney&apos;s fees) arising from your use of the website
            or your violation of this Disclaimer or any applicable law.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            7. Age Requirement
          </h2>
          <p>
            This website is intended for use by individuals aged 13 and older. By
            using this website, you represent that you are at least 13 years of
            age. If you are under 13, please do not use this website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            8. Changes to This Disclaimer
          </h2>
          <p>
            We may update this Disclaimer at any time. Changes will be posted on
            this page with an updated effective date. Your continued use of the
            website after changes are posted constitutes your acceptance of the
            revised Disclaimer.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">9. Contact</h2>
          <p>
            If you have questions about this Disclaimer or concerns about content
            on this website, please reach out to the site administrators through
            the community board.
          </p>
        </section>

        <div className="pt-4 border-t border-border text-xs text-muted">
          <p>
            This Disclaimer was last reviewed on March 10, 2026. It is designed
            to comply with applicable federal and state law, including Section 230
            of the Communications Decency Act.
          </p>
        </div>
      </div>
    </div>
  );
}
