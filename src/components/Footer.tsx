import Link from "next/link";
import { TreePine } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white mt-auto">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-primary-dark mb-3">
              <TreePine className="h-5 w-5" />
              <span>West Rushville Community Board</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              A community-driven platform for West Rushville residents to voice
              their needs and track local ordinances.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted hover:text-foreground transition-colors">
                  Community Board
                </Link>
              </li>
              <li>
                <Link href="/ordinances" className="text-muted hover:text-foreground transition-colors">
                  Ordinances
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted mb-3">
              Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-muted hover:text-foreground transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-xs text-muted text-center">
            This website is independently operated by community members and is{" "}
            <strong>not affiliated with, endorsed by, or connected to</strong>{" "}
            the Village of West Rushville, Rushcreek Township, Fairfield County,
            or any government entity. &copy; {new Date().getFullYear()} West
            Rushville Community Board.
          </p>
        </div>
      </div>
    </footer>
  );
}
