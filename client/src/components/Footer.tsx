import { Link } from "wouter";
import { SiLinkedin } from "react-icons/si";
import { ExternalLink } from "lucide-react";
import { NewsletterCapture } from "./NewsletterCapture";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Newsletter row */}
        <div className="mb-10 pb-10 border-b">
          <div className="max-w-sm">
            <NewsletterCapture compact />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-10 mb-10">

          {/* Column 1 — Explore */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Explore
            </p>
            <ul className="space-y-2">
              {[
                { label: "About", href: "/about" },
                { label: "Tech Blog", href: "/blog/tech" },
                { label: "Personal Blog", href: "/blog/personal" },
                { label: "Contact", href: "/contact" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 — Books & Programs */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Books &amp; Programs
            </p>
            <ul className="space-y-2">
              {[
                { label: "The Richest Room", href: "/cx-book" },
                { label: "AI Productivity Guide", href: "/ai-productivity" },
                { label: "AI Literacy Program", href: "/ai-literacy" },
                { label: "Podcast", href: "/podcast" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Connect */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Connect
            </p>
            <div className="flex items-center gap-3 mb-6">
              <a
                href="https://www.linkedin.com/in/kendrazin/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin"
                className="text-muted-foreground hover:text-primary transition-colors p-2 hover-elevate active-elevate-2 rounded-md"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
            </div>
            <ul className="space-y-2">
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Column 4 — My Brands */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              My Brands
            </p>
            <div className="flex flex-col gap-3">
              {[
                { label: "kendrazin.com", href: "https://kendrazin.com" },
                { label: "defaultmode.io", href: "https://defaultmode.io" },
              ].map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-border text-sm font-medium text-foreground hover-elevate transition-colors"
                >
                  {label}
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-sm font-semibold text-foreground">Signal Orange</p>
            <p className="text-xs text-muted-foreground">
              © {currentYear} Ken Drazin. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
