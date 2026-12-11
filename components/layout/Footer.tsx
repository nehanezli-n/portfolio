import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE, getActiveSocials } from "@/content/site";

export function Footer() {
  const year = 2026;
  const activeSocials = getActiveSocials();

  return (
    <footer className="border-t border-hairline bg-ink text-bone">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 sm:pb-28 lg:px-8 lg:pt-20 lg:pb-32">
        {/* Small CTA band */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-12 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
              Start a conversation
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-5xl">
              {SITE.footer.ctaHeading}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-bone transition-colors hover:bg-coral-hover"
            >
              Let&apos;s connect
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="font-display text-3xl uppercase tracking-wide text-bone"
            >
              {SITE.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {SITE.footer.brandLine}
            </p>
            <p className="mt-4 text-xs text-muted">{SITE.locationNote}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center text-bone/85 transition-colors hover:text-coral sm:min-h-0"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="inline-flex min-h-[44px] items-center text-bone/85 transition-colors hover:text-coral sm:min-h-0"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] items-center text-bone/85 transition-colors hover:text-coral sm:min-h-0"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center text-bone/85 transition-colors hover:text-coral sm:min-h-0"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Connect
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-[44px] items-center text-bone/85 transition-colors hover:text-coral sm:min-h-0"
                >
                  {SITE.email}
                </a>
              </li>
              {activeSocials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-bone/85 transition-colors hover:text-coral sm:min-h-0"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>{SITE.footer.servicesLine}</p>
        </div>
      </div>
    </footer>
  );
}
