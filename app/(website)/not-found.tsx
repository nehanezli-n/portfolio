import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
        404 — Page not found
      </p>
      <h1 className="mt-4 max-w-2xl font-display text-6xl uppercase leading-[0.95] tracking-tight text-bone sm:text-8xl">
        That link didn&apos;t <span className="text-coral">convert.</span>
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
        The page you&apos;re looking for has moved or doesn&apos;t exist. Let&apos;s get you
        back to where the strategy lives.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <MagneticButton href="/" variant="coral">
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </MagneticButton>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-full border border-hairline px-6 py-3 text-sm font-semibold text-bone transition-colors hover:border-bone/50"
        >
          Contact Neha
        </Link>
      </div>
    </section>
  );
}
