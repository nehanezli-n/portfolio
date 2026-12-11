import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE, getActiveSocials } from "@/content/site";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Neha Nezli N for performance marketing, web development or social media strategy.",
};

export default function ContactPage() {
  const activeSocials = getActiveSocials();

  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
            Contact
          </p>
          <h1 className="mt-3 font-display text-6xl uppercase leading-[0.95] tracking-tight text-bone sm:text-7xl">
            Let&apos;s talk about your{" "}
            <span className="text-coral">growth.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Tell me a bit about what you&apos;re selling and where you&apos;re
            stuck. You&apos;ll hear back directly from me, not an account
            manager.
          </p>

          <div className="mt-10 space-y-4 border-t border-hairline pt-8 text-sm">
            <a
              href={`mailto:${SITE.email}`}
              className="flex min-h-[44px] items-center gap-3 text-bone transition-colors hover:text-coral"
            >
              <Mail className="h-4 w-4 text-coral" />
              <span>{SITE.email}</span>
            </a>

            <div className="flex flex-wrap gap-3 pt-2">
              {activeSocials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-hairline px-4 py-2 text-xs font-semibold text-bone transition-colors hover:border-coral hover:text-coral"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
